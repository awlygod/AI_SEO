import acmeLogo from "@/assets/logo-acme.png";
import apexLogo from "@/assets/logo-apex.png";
import celestiallogo from "@/assets/logo-celestial.png";
import quantumLogo from "@/assets/logo-quantum.png";
import pulseLogo from "@/assets/logo-pulse.png";
import echoLogo from "@/assets/logo-echo.png";

export const LogoTicker = () => {
  return (
  <section className="py-20 md:py-24">
    <div className="container">
      <div className="flex items-center gap-10">
        <div className="flex-1 md:flex-none pl-4 md:pl-8">
          <h2 className="text-white/90">Trusted by top innovative teams</h2>
        </div>
        <div className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex flex-none gap-14">
            {[
              acmeLogo,
              apexLogo,
              celestiallogo,
              quantumLogo,
              pulseLogo,
              echoLogo
            ].map((logo) => (
              <img src={logo.src} key={logo.src} className="h-6 w-auto" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};