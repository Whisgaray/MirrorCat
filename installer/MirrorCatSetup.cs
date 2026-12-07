using System;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Instalador de MirrorCat v1.1.0")]
[assembly: AssemblyProduct("MirrorCat")]
[assembly: AssemblyCompany("MirrorCat")]
[assembly: AssemblyDescription("Instalador automatico de MirrorCat v1.1.0")]
[assembly: AssemblyVersion("1.1.0.0")]
[assembly: AssemblyFileVersion("1.1.0.0")]

namespace MirrorCatInstaller
{
    public class SubStream : Stream
    {
        private readonly Stream _baseStream;
        private readonly long _start;
        private readonly long _length;
        private long _pos;

        public SubStream(Stream baseStream, long start, long length)
        {
            _baseStream = baseStream;
            _start = start;
            _length = length;
            _pos = 0;
            _baseStream.Position = _start;
        }

        public override bool CanRead { get { return true; } }
        public override bool CanSeek { get { return true; } }
        public override bool CanWrite { get { return false; } }
        public override long Length { get { return _length; } }
        public override long Position
        {
            get { return _pos; }
            set { Seek(value, SeekOrigin.Begin); }
        }

        public override void Flush() { }

        public override int Read(byte[] buffer, int offset, int count)
        {
            long rem = _length - _pos;
            if (rem <= 0) return 0;
            if (count > rem) count = (int)rem;
            _baseStream.Position = _start + _pos;
            int read = _baseStream.Read(buffer, offset, count);
            _pos += read;
            return read;
        }

        public override long Seek(long offset, SeekOrigin origin)
        {
            long next = _pos;
            if (origin == SeekOrigin.Begin) next = offset;
            else if (origin == SeekOrigin.Current) next = _pos + offset;
            else if (origin == SeekOrigin.End) next = _length + offset;
            if (next < 0) next = 0;
            if (next > _length) next = _length;
            _pos = next;
            _baseStream.Position = _start + _pos;
            return _pos;
        }

        public override void SetLength(long value) { throw new NotSupportedException(); }
        public override void Write(byte[] buffer, int offset, int count) { throw new NotSupportedException(); }
    }

    public class SetupForm : Form
    {
        public const string UninstallRegKeyPath = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\MirrorCat";

        [DllImport("shell32.dll")]
        private static extern void SHChangeNotify(int wEventId, int uFlags, IntPtr dwItem1, IntPtr dwItem2);

        private Label _titleLabel;
        private Label _statusLabel;
        private ProgressBar _progressBar;

        public SetupForm()
        {
            Text = "Instalador de MirrorCat";
            Size = new Size(440, 175);
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = false;
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = Color.FromArgb(42, 51, 64);
            ForeColor = Color.FromArgb(244, 247, 251);

            try
            {
                Icon = Icon.ExtractAssociatedIcon(Assembly.GetExecutingAssembly().Location);
            }
            catch { }

            _titleLabel = new Label();
            _titleLabel.Text = "Instalando MirrorCat...";
            _titleLabel.Font = new Font("Segoe UI", 13f, FontStyle.Bold);
            _titleLabel.ForeColor = Color.FromArgb(244, 247, 251);
            _titleLabel.Location = new Point(22, 20);
            _titleLabel.Size = new Size(385, 28);
            Controls.Add(_titleLabel);

            _statusLabel = new Label();
            _statusLabel.Text = "Preparando archivos...";
            _statusLabel.Font = new Font("Segoe UI", 9.5f, FontStyle.Regular);
            _statusLabel.ForeColor = Color.FromArgb(178, 191, 208);
            _statusLabel.Location = new Point(24, 54);
            _statusLabel.Size = new Size(385, 24);
            Controls.Add(_statusLabel);

            _progressBar = new ProgressBar();
            _progressBar.Location = new Point(24, 88);
            _progressBar.Size = new Size(380, 22);
            _progressBar.Style = ProgressBarStyle.Continuous;
            _progressBar.Minimum = 0;
            _progressBar.Maximum = 100;
            _progressBar.Value = 5;
            Controls.Add(_progressBar);

            Shown += OnFormShown;
        }

        private void UpdateStatus(string msg, int pct)
        {
            if (InvokeRequired)
            {
                BeginInvoke(new Action<string, int>(UpdateStatus), msg, pct);
                return;
            }
            _statusLabel.Text = msg;
            _progressBar.Value = Math.Max(0, Math.Min(100, pct));
        }

        private void OnFormShown(object sender, EventArgs e)
        {
            string[] args = Environment.GetCommandLineArgs();
            for (int i = 1; i < args.Length; i++)
            {
                if (args[i] == "--verify-only")
                {
                    Close();
                    return;
                }
            }
            Thread t = new Thread(RunInstall);
            t.IsBackground = true;
            t.Start();
        }

        private void RunInstall()
        {
            try
            {
                // 1) Stop running MirrorCat.exe if open
                UpdateStatus("Cerrando instancias previas de MirrorCat...", 10);
                foreach (var proc in System.Diagnostics.Process.GetProcessesByName("MirrorCat"))
                {
                    try { proc.Kill(); proc.WaitForExit(2000); } catch { }
                }

                string destDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Programs",
                    "MirrorCat"
                );
                Directory.CreateDirectory(destDir);

                string selfPath = Assembly.GetExecutingAssembly().Location;
                string selfDir = Path.GetDirectoryName(selfPath);

                // Check for embedded ZIP payload at the end of this .exe ("MCATZIP1" + int64 size)
                Stream zipStream = null;
                long stubLength = 0;
                FileStream selfFs = new FileStream(selfPath, FileMode.Open, FileAccess.Read, FileShare.Read);
                if (selfFs.Length > 32)
                {
                    selfFs.Position = selfFs.Length - 16;
                    byte[] trailer = new byte[16];
                    selfFs.Read(trailer, 0, 16);
                    string magic = Encoding.ASCII.GetString(trailer, 0, 8);
                    if (magic == "MCATZIP1")
                    {
                        long zipLen = BitConverter.ToInt64(trailer, 8);
                        long zipStart = selfFs.Length - 16 - zipLen;
                        if (zipStart > 0 && zipLen > 0)
                        {
                            stubLength = zipStart;
                            zipStream = new SubStream(selfFs, zipStart, zipLen);
                        }
                    }
                }

                // Fallback: look for adjacent GatoVOID.zip or MirrorCat.zip
                if (zipStream == null)
                {
                    selfFs.Dispose();
                    string extZip = Path.Combine(selfDir, "MirrorCat.zip");
                    if (!File.Exists(extZip)) extZip = Path.Combine(selfDir, "GatoVOID.zip");
                    if (File.Exists(extZip))
                    {
                        zipStream = new FileStream(extZip, FileMode.Open, FileAccess.Read, FileShare.Read);
                    }
                    else
                    {
                        throw new Exception("No se encontro el paquete de instalacion.");
                    }
                }

                using (zipStream)
                using (ZipArchive archive = new ZipArchive(zipStream, ZipArchiveMode.Read))
                {
                    int total = archive.Entries.Count;
                    int index = 0;

                    string prefix = "";
                    foreach (var entry in archive.Entries)
                    {
                        string fn = entry.FullName.Replace('\\', '/');
                        if (fn.StartsWith("GatoVOID/dist/MirrorCat/", StringComparison.OrdinalIgnoreCase))
                        {
                            prefix = "GatoVOID/dist/MirrorCat/";
                            break;
                        }
                        else if (fn.StartsWith("MirrorCat/", StringComparison.OrdinalIgnoreCase))
                        {
                            prefix = "MirrorCat/";
                            break;
                        }
                    }

                    foreach (var entry in archive.Entries)
                    {
                        index++;
                        string fn = entry.FullName.Replace('\\', '/');
                        if (!string.IsNullOrEmpty(prefix))
                        {
                            if (!fn.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)) continue;
                            fn = fn.Substring(prefix.Length);
                        }
                        if (string.IsNullOrEmpty(fn)) continue;

                        string outPath = Path.Combine(destDir, fn.Replace('/', Path.DirectorySeparatorChar));
                        if (fn.EndsWith("/"))
                        {
                            Directory.CreateDirectory(outPath);
                            continue;
                        }

                        Directory.CreateDirectory(Path.GetDirectoryName(outPath));
                        using (Stream es = entry.Open())
                        using (FileStream ofs = new FileStream(outPath, FileMode.Create, FileAccess.Write))
                        {
                            es.CopyTo(ofs);
                        }

                        if (index % 8 == 0 || index == total)
                        {
                            int pct = 12 + (int)((index * 74.0) / Math.Max(1, total));
                            UpdateStatus("Descomprimiendo e instalando archivos (" + index + "/" + total + ")...", pct);
                        }
                    }
                }

                // Write lightweight uninstaller stub to destDir\Uninstall-MirrorCat.exe
                string uninstallerPath = Path.Combine(destDir, "Uninstall-MirrorCat.exe");
                try
                {
                    if (stubLength > 0 && stubLength < 5 * 1024 * 1024)
                    {
                        using (FileStream sfs = new FileStream(selfPath, FileMode.Open, FileAccess.Read, FileShare.Read))
                        using (FileStream ufs = new FileStream(uninstallerPath, FileMode.Create, FileAccess.Write))
                        {
                            byte[] buf = new byte[stubLength];
                            int read = sfs.Read(buf, 0, (int)stubLength);
                            ufs.Write(buf, 0, read);
                        }
                    }
                }
                catch { }

                UpdateStatus("Registrando en Aplicaciones de Windows y Escritorio...", 92);
                string exeTarget = Path.Combine(destDir, "MirrorCat.exe");
                string icoTarget = Path.Combine(destDir, "MirrorCat-v2.ico");
                if (!File.Exists(icoTarget)) icoTarget = Path.Combine(destDir, "MirrorCat.ico");
                if (!File.Exists(icoTarget)) icoTarget = exeTarget;

                CreateShortcut(
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "MirrorCat.lnk"),
                    exeTarget,
                    destDir,
                    icoTarget
                );
                CreateShortcut(
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "MirrorCat.lnk"),
                    exeTarget,
                    destDir,
                    icoTarget
                );

                RegisterInWindowsApps(destDir, exeTarget, icoTarget, uninstallerPath);

                try { SHChangeNotify(0x08000000, 0x0000, IntPtr.Zero, IntPtr.Zero); } catch { }

                UpdateStatus("¡Instalacion completada! Iniciando MirrorCat...", 100);
                Thread.Sleep(450);

                if (File.Exists(exeTarget))
                {
                    System.Diagnostics.ProcessStartInfo psi = new System.Diagnostics.ProcessStartInfo(exeTarget);
                    psi.WorkingDirectory = destDir;
                    psi.UseShellExecute = true;
                    System.Diagnostics.Process.Start(psi);
                }

                Invoke(new Action(Close));
            }
            catch (Exception ex)
            {
                Invoke(new Action(() =>
                {
                    MessageBox.Show(this, "Error durante la instalacion:\n" + ex.Message, "MirrorCat", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    Close();
                }));
            }
        }

        public static void RegisterInWindowsApps(string destDir, string exeTarget, string icoTarget, string uninstallerPath)
        {
            try
            {
                using (RegistryKey key = Registry.CurrentUser.CreateSubKey(UninstallRegKeyPath))
                {
                    if (key != null)
                    {
                        key.SetValue("DisplayName", "MirrorCat", RegistryValueKind.String);
                        key.SetValue("DisplayVersion", "1.1.0", RegistryValueKind.String);
                        key.SetValue("Publisher", "MirrorCat", RegistryValueKind.String);
                        key.SetValue("DisplayIcon", icoTarget, RegistryValueKind.String);
                        key.SetValue("InstallLocation", destDir, RegistryValueKind.String);
                        key.SetValue("InstallDate", DateTime.Now.ToString("yyyyMMdd"), RegistryValueKind.String);
                        key.SetValue("UninstallString", "\"" + uninstallerPath + "\" --uninstall", RegistryValueKind.String);
                        key.SetValue("QuietUninstallString", "\"" + uninstallerPath + "\" --uninstall --silent", RegistryValueKind.String);
                        key.SetValue("EstimatedSize", 425000, RegistryValueKind.DWord);
                        key.SetValue("NoModify", 1, RegistryValueKind.DWord);
                        key.SetValue("NoRepair", 1, RegistryValueKind.DWord);
                    }
                }
            }
            catch { }
        }

        public static void RunUninstall(bool silent)
        {
            if (!silent)
            {
                DialogResult dr = MessageBox.Show(
                    "¿Deseas desinstalar MirrorCat de tu equipo?",
                    "Desinstalar MirrorCat",
                    MessageBoxButtons.YesNo,
                    MessageBoxIcon.Question
                );
                if (dr != DialogResult.Yes) return;
            }

            try
            {
                foreach (var proc in System.Diagnostics.Process.GetProcessesByName("MirrorCat"))
                {
                    try { proc.Kill(); proc.WaitForExit(2000); } catch { }
                }

                string deskLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "MirrorCat.lnk");
                string progLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "MirrorCat.lnk");
                if (File.Exists(deskLnk)) { try { File.Delete(deskLnk); } catch { } }
                if (File.Exists(progLnk)) { try { File.Delete(progLnk); } catch { } }

                try { Registry.CurrentUser.DeleteSubKeyTree(UninstallRegKeyPath, false); } catch { }
                try { SHChangeNotify(0x08000000, 0x0000, IntPtr.Zero, IntPtr.Zero); } catch { }

                string destDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Programs",
                    "MirrorCat"
                );
                if (Directory.Exists(destDir))
                {
                    System.Diagnostics.ProcessStartInfo psi = new System.Diagnostics.ProcessStartInfo("cmd.exe");
                    psi.Arguments = "/c timeout /t 1 /nobreak >nul & rmdir /s /q \"" + destDir + "\"";
                    psi.CreateNoWindow = true;
                    psi.UseShellExecute = false;
                    System.Diagnostics.Process.Start(psi);
                }

                if (!silent)
                {
                    MessageBox.Show("MirrorCat se ha desinstalado correctamente.", "MirrorCat", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            catch (Exception ex)
            {
                if (!silent)
                {
                    MessageBox.Show("Error al desinstalar: " + ex.Message, "MirrorCat", MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
            }
        }

        private static void CreateShortcut(string lnkPath, string targetPath, string workDir, string iconPath)
        {
            try
            {
                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                object shell = Activator.CreateInstance(shellType);
                object shortcut = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnkPath });
                Type scType = shortcut.GetType();
                scType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, shortcut, new object[] { targetPath });
                scType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, shortcut, new object[] { workDir });
                scType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, shortcut, new object[] { iconPath + ",0" });
                scType.InvokeMember("Description", BindingFlags.SetProperty, null, shortcut, new object[] { "MirrorCat - Companero 3D de escritorio" });
                scType.InvokeMember("Save", BindingFlags.InvokeMethod, null, shortcut, null);
            }
            catch { }
        }

        [STAThread]
        public static void Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            bool isUninstall = false;
            bool isSilent = false;
            bool isRegisterOnly = false;
            string exeName = Path.GetFileName(Assembly.GetExecutingAssembly().Location) ?? "";
            if (exeName.StartsWith("Uninstall", StringComparison.OrdinalIgnoreCase))
            {
                isUninstall = true;
            }
            if (args != null)
            {
                foreach (string a in args)
                {
                    if (a.Equals("--uninstall", StringComparison.OrdinalIgnoreCase) || a.Equals("/uninstall", StringComparison.OrdinalIgnoreCase))
                        isUninstall = true;
                    if (a.Equals("--silent", StringComparison.OrdinalIgnoreCase) || a.Equals("/S", StringComparison.OrdinalIgnoreCase))
                        isSilent = true;
                    if (a.Equals("--register-current", StringComparison.OrdinalIgnoreCase))
                        isRegisterOnly = true;
                }
            }

            if (isRegisterOnly)
            {
                string destDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Programs",
                    "MirrorCat"
                );
                if (!Directory.Exists(Path.Combine(destDir, "resources")))
                {
                    destDir = @"C:\Users\GarayW\Desktop\gato\GatoVOID\dist\MirrorCat";
                }
                string exeTarget = Path.Combine(destDir, "MirrorCat.exe");
                string icoTarget = Path.Combine(destDir, "MirrorCat-v2.ico");
                if (!File.Exists(icoTarget)) icoTarget = exeTarget;
                string uninstallerPath = Path.Combine(destDir, "Uninstall-MirrorCat.exe");
                RegisterInWindowsApps(destDir, exeTarget, icoTarget, uninstallerPath);
                return;
            }

            if (isUninstall)
            {
                RunUninstall(isSilent);
                return;
            }

            Application.Run(new SetupForm());
        }
    }
}
