import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Code from "@/components/Code";
import { coprUrl, obsUrl, packageRepos, releasesUrl, repoUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Install Ajazzy on Linux (Fedora, Debian, Ubuntu, openSUSE, Arch)",
  description: "Install Ajazzy from its package repositories, or download the latest release: .deb for Debian/Ubuntu, .rpm for Fedora, an Arch package, AppImage, Flatpak, standalone tarballs, or build from source.",
  alternates: { canonical: "/download/" },
};

const options = [
  { name: "Debian / Ubuntu", file: ".deb · amd64, arm64", cmd: "sudo apt install ./ajazzy_*.deb" },
  { name: "Fedora", file: ".rpm · x86_64, aarch64", cmd: "sudo dnf install ./ajazzy-*.rpm" },
  { name: "Arch and derivatives", file: ".pkg.tar.zst · x86_64", cmd: "sudo pacman -U ./ajazzy-*.pkg.tar.zst" },
  { name: "AppImage", file: ".AppImage · x86_64, aarch64", cmd: "chmod +x Ajazzy-*.AppImage\n./Ajazzy-*.AppImage" },
  { name: "Flatpak", file: ".flatpak · x86_64, aarch64", cmd: "flatpak install --user ./ajazzy-*.flatpak" },
  { name: "Tarballs", file: ".tar.gz · CLI or GUI", cmd: "tar xf ajazzy-*.tar.gz" },
];

export default function DownloadPage() {
  return (
    <PageShell
      path="/download/"
      title="Download"
      lead="Add the package repository for your distribution to get updates with the rest of your system, or download a single file."
    >
      <h2 className="text-2xl font-semibold tracking-tight">Package repositories <span className="text-accent">· recommended</span></h2>
      <p className="mt-3 text-muted">Hosted on <a href={coprUrl} className="underline underline-offset-4 hover:text-accent">Fedora COPR</a> and the <a href={obsUrl} className="underline underline-offset-4 hover:text-accent">openSUSE Build Service</a>.</p>
      <ul className="mt-8 space-y-8">
        {packageRepos.map((r) => (
          <li key={r.name} className="min-w-0 border-t border-line pt-5">
            <p className="font-mono text-xs text-muted">{r.file}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">{r.name}</h3>
            <Code>{r.cmd}</Code>
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">Single files</h2>
      <p className="mb-5 mt-3 text-muted">These do not update by themselves.</p>
      <a href={releasesUrl} className="inline-block rounded bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:opacity-85">
        Latest release on GitHub →
      </a>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {options.map((o) => (
          <li key={o.name} className="border-t border-line pt-5">
            <p className="font-mono text-xs text-muted">{o.file}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">{o.name}</h3>
            <Code>{o.cmd}</Code>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">Download only the file for your processor, so each pattern matches a single file. The Flatpak needs the Flathub remote for its GNOME runtime.</p>

      <section className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">After installing</h2>
          <p className="mt-3 text-muted">The repositories and the deb, rpm and Arch packages set up access to the mouse for you. With the AppImage, Flatpak or tarballs, follow the popup in the app, or run this from a source checkout or tarball folder (use the path to <code className="font-mono text-sm">71-ajazzy.rules</code>). See <Link href="/docs/#permissions" className="underline underline-offset-4 hover:text-accent">Permissions</Link>.</p>
          <Code>{`sudo cp udev/71-ajazzy.rules /etc/udev/rules.d/
sudo udevadm control --reload-rules && sudo udevadm trigger`}</Code>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Build from source</h2>
          <p className="mt-3 text-muted">C11 compiler, plus GTK4 and libadwaita headers for the GUI.</p>
          <Code>{`git clone ${repoUrl}.git
cd Ajazzy && make && sudo make install`}</Code>
        </div>
      </section>
    </PageShell>
  );
}
