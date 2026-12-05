import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Code from "@/components/Code";
import JsonLd from "@/components/JsonLd";
import { abs, issuesUrl, packageRepos, repoUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation: install, udev rule, desktop app and CLI",
  description: "How to install Ajazzy on Linux, set up the udev rule for hidraw access, and use the GTK4 desktop app, and the optional ajazzyctl CLI, to configure AJAZZ mice.",
  alternates: { canonical: "/docs/" },
};

const toc = [
  ["install", "Installing"],
  ["permissions", "Permissions"],
  ["gui", "Using the app"],
  ["data", "Your data"],
  ["cli", "Command line (optional)"],
  ["battery", "Battery"],
  ["troubleshooting", "Troubleshooting"],
  ["development", "Development"],
];

const formats = [
  [".deb", "amd64, arm64", "Installed"],
  [".rpm (Fedora)", "x86_64, aarch64", "Installed"],
  ["Arch package", "x86_64", "Installed"],
  ["AppImage", "x86_64, aarch64", "Set up from the app"],
  ["Flatpak", "x86_64, aarch64", "Run the command the app shows"],
  ["Tarballs", "x86_64, aarch64", "Included; install it yourself"],
];

const pages = [
  ["Overview", "Battery ring, DPI, report rate, lighting, battery saver, one-click profiles, button summary, device details."],
  ["Buttons", "Click a button on the mouse picture, pick a function, record a shortcut, add a macro or rapid-fire, reset."],
  ["Performance", "Battery saver, DPI stages, report rate, sensor tuning, sleep/wake/debounce."],
  ["Lighting", "Effect gallery, per-effect colours and speed, presets. Software effects are clearly labelled."],
  ["Macros", "Library with live recording, step editor, repeat modes, import/export."],
  ["Profiles", "Save, apply, import and export whole-mouse setups including macros."],
  ["Settings", "Theme, start with the computer, tray behaviour, low-battery warning, diagnostics."],
];

export default function DocsPage() {
  return (
    <PageShell
      path="/docs/"
      title="Documentation"
      lead="Everything you need to install Ajazzy, give it access to your mouse, and configure it from the desktop app, or from the command line if you prefer."
    >
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: "Ajazzy documentation",
        url: abs("/docs/"),
        about: "Configuring AJAZZ gaming mice on Linux",
        inLanguage: "en",
      }} />
      <div className="grid gap-12 lg:grid-cols-[14rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page" className="text-sm">
            <p className="font-semibold">On this page</p>
            <ul className="mt-3 space-y-2 text-muted">
              {toc.map(([id, label]) => (<li key={id}><a href={`#${id}`} className="hover:text-ink">{label}</a></li>))}
            </ul>
          </nav>
        </aside>

        <article className="max-w-3xl space-y-14 leading-relaxed text-muted [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:font-semibold [&_h3]:text-ink [&_code]:font-mono [&_code]:text-[13px] [&_:not(pre)>code]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent [&_p]:mt-3">
          <section id="install" className="scroll-mt-24">
            <h2>Installing</h2>
            <p>The recommended way is the package repository for your distribution: Ajazzy is then updated with the rest of your system.</p>
            {packageRepos.map((r) => (
              <div key={r.name}>
                <h3>{r.name}</h3>
                <p className="text-sm">{r.file}</p>
                <Code label="Terminal">{r.cmd}</Code>
              </div>
            ))}
            <h3>Single files</h3>
            <p>
              Each <a href={`${repoUrl}/releases/latest`}>release</a> also has the files below, which do not update by themselves. Commands for each one are on the <Link href="/download/">download page</Link>.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-line">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead className="bg-surface text-muted"><tr><th className="px-5 py-3 font-medium">Format</th><th className="px-5 py-3 font-medium">Processors</th><th className="px-5 py-3 font-medium">udev rule</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {formats.map(([f, a, r]) => (<tr key={f}><th scope="row" className="px-5 py-3 font-medium text-ink">{f}</th><td className="px-5 py-3">{a}</td><td className="px-5 py-3">{r}</td></tr>))}
                </tbody>
              </table>
            </div>
            <p>The Flatpak has no tray icon, start-with-the-computer or start-minimised option, so closing its window quits. It needs access to all devices, because hidraw has no narrower Flatpak permission.</p>
            <h3>Build from source</h3>
            <p>You need a C11 compiler. The GUI also needs GTK4 and libadwaita development headers (<code>gtk4-devel</code> / <code>libgtk-4-dev</code>, <code>libadwaita-devel</code> / <code>libadwaita-1-dev</code>). <code>gettext</code> is optional and only used for the Portuguese translation.</p>
            <Code label="Terminal">{`git clone ${repoUrl}.git
cd Ajazzy
make                 # ajazzyctl, ajazzy-gui (if GTK4/libadwaita found), pt_BR translation
sudo make install    # /usr/local by default; set PREFIX= to change`}</Code>
            <p>Build packages yourself with the scripts in <code>packaging/</code>: <code>build-deb.sh</code>, <code>build-rpm.sh</code>, <code>build-arch.sh</code>, <code>build-appimage.sh</code> (downloads linuxdeploy) and <code>build-tarballs.sh</code>. The Flatpak manifest is in <code>packaging/flatpak/</code>.</p>
          </section>

          <section id="permissions" className="scroll-mt-24">
            <h2>Permissions</h2>
            <p>The mouse's configuration interface appears as a <code>/dev/hidraw*</code> device owned by root. A udev rule lets your user talk to it without <code>sudo</code>. The repositories and the deb, rpm and Arch packages install it.</p>
            <p>If the mouse is plugged in and access is missing, the app shows a popup once per run with the full command and a <strong className="text-ink">Copy the command</strong> button. Outside Flatpak it also offers <strong className="text-ink">Fix it automatically</strong>, which asks for your password through <code>pkexec</code>.</p>
            <p>To do it by hand from a source checkout, then replug the mouse or dongle:</p>
            <Code label="Terminal">{`sudo cp udev/71-ajazzy.rules /etc/udev/rules.d/
sudo udevadm control --reload-rules
sudo udevadm trigger`}</Code>
          </section>

          <section id="gui" className="scroll-mt-24">
            <h2>Using the app</h2>
            <p>
              Launch <code>ajazzy-gui</code> or find “Ajazzy” in your app launcher. It follows your system theme and uses the Portuguese translation on a <code>pt_BR</code> locale.
              Everything applies the moment you change it, and every value on screen is re-read from the mouse.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-line">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-surface text-muted"><tr><th className="px-5 py-3 font-medium">Page</th><th className="px-5 py-3 font-medium">What it does</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {pages.map(([p, d]) => (<tr key={p}><th scope="row" className="px-5 py-3 align-top font-medium text-ink">{p}</th><td className="px-5 py-3">{d}</td></tr>))}
                </tbody>
              </table>
            </div>
            <p>Shortcuts: <code>Ctrl+1…7</code> switch page, <code>F5</code> re-reads the mouse, <code>Ctrl+Q</code> quits. Closing the window keeps Ajazzy in the tray; on GNOME that needs the <a href="https://extensions.gnome.org/extension/615/appindicator-support/">AppIndicator extension</a>.</p>
          </section>

          <section id="data" className="scroll-mt-24">
            <h2>Your data</h2>
            <p>Settings, profiles, macros and lighting presets are plain files on your computer, under <code>~/.config/ajazzy</code> (inside the app's own folder in <code>~/.var/app</code> with Flatpak). Profiles and macros can be imported and exported. <strong className="text-ink">Settings → Delete local data</strong> removes them.</p>
            <p>Saving a profile waits until the mouse has been read. If Ajazzy says it is still reading, wake the mouse and try again.</p>
          </section>

          <section id="cli" className="scroll-mt-24">
            <h2>Command line (optional)</h2>
            <p><code>ajazzyctl</code> is scriptable and ideal for headless setups, keybinds and automation.</p>
            <Code label="Device, DPI and report rate">{`ajazzyctl info                          # what's connected, and what's confirmed for it
ajazzyctl battery
ajazzyctl dpi list
ajazzyctl dpi set 1 1600                # stage 1-6, 100-26000, in steps of 100
ajazzyctl dpi active 3                  # switch to stage 3
ajazzyctl dpi reset
ajazzyctl dpicolor list
ajazzyctl dpicolor set 1 ff0000         # indicator colour of stage 1
ajazzyctl dpicolor reset
ajazzyctl rate get
ajazzyctl rate set 1000                 # 125, 250, 500 or 1000 Hz`}</Code>
            <Code label="Lighting, sensor and power">{`ajazzyctl rgb get
ajazzyctl rgb steady ff0000 4           # colour (RRGGBB), brightness 0-4
ajazzyctl rgb breathing 4 2 ff0000 0000ff   # brightness, speed, up to 7 colours
ajazzyctl rgb flow 4 2                  # also neon, wave; not visible on every model
ajazzyctl rgb off
ajazzyctl sensor get
ajazzyctl sensor liftoff 2              # 1 or 2 mm
ajazzyctl sensor anglesnap 0
ajazzyctl sensor ripple 0
ajazzyctl sensor motionsync 1
ajazzyctl power get
ajazzyctl power sleep 600               # 0-2550 seconds, rounded to 10
ajazzyctl power wake 1                  # wake on movement
ajazzyctl power light-idle-off 1
ajazzyctl power debounce 8              # milliseconds`}</Code>
            <Code label="Buttons, macros and reset">{`ajazzyctl keys list-functions
ajazzyctl keys set 5 volume-up          # button 5 -> volume up
ajazzyctl keys set-key 5 c ctrl         # button 5 -> Ctrl+C
ajazzyctl keys set-fire 5 5 1           # rapid-fire: interval, count
ajazzyctl keys reset-slot 5
ajazzyctl keys reset                    # every button
ajazzyctl macro set 5 10 a b            # button 5, 10 ms delay, press a then b
ajazzyctl reset factory                 # asks first; -y skips the question`}</Code>
            <p><code>ajazzyctl</code> exits with a non-zero status when a command is invalid or the mouse doesn't answer, so scripts can detect failures. Its messages are in English.</p>
            <p><code>ajazzyctl watch</code> and <code>ajazzyctl raw</code> exist for protocol research, not everyday use.</p>
          </section>

          <section id="battery" className="scroll-mt-24">
            <h2>Easy on the mouse's battery</h2>
            <p>Presence is checked locally, battery is read only every 30 s (2 min when hidden in the tray), and nothing polls the mouse while it sleeps. The <strong className="text-ink">Battery saver</strong> switch combines 250 Hz, a short sleep timer, lights off and idle light-off, and restores your settings afterwards.</p>
          </section>

          <section id="troubleshooting" className="scroll-mt-24">
            <h2>Troubleshooting</h2>
            <h3>“Permission needed”</h3>
            <p>Install the udev rule (see <a href="#permissions">Permissions</a>), then replug the mouse or dongle.</p>
            <h3>The mouse is asleep</h3>
            <p>A sleeping mouse doesn't answer. Move it or click a button; the app notices on its own.</p>
            <h3>No tray icon</h3>
            <p>GNOME needs the AppIndicator extension. The Flatpak has no tray icon.</p>
            <h3>Reporting a problem</h3>
            <p>Use <strong className="text-ink">Settings → Copy diagnostics</strong> and paste the result into an <a href={issuesUrl}>issue</a>.</p>
          </section>

          <section id="development" className="scroll-mt-24">
            <h2>Development</h2>
            <p>None of the tests need a mouse.</p>
            <Code label="Terminal">{`make test                                  # wire format
make -f Makefile -f tests/extra.mk test-extra   # device table, GUI helpers, CLI arguments
AJAZZY_NO_DEVICE=1 ./ajazzy-gui            # review the "no mouse" screen
AJAZZY_NO_DEVICE=p ./ajazzy-gui            # review the permission screen`}</Code>
          </section>
        </article>
      </div>
    </PageShell>
  );
}
