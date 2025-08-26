import Button from "@/components/Button";
import starsBg from '@/assets/stars.png';
export const Hero = () => {
  return( 
  <section className="h-[492px] md:h[800px] flex items-center overflow-hidden relative [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]" 
  style={{
    backgroundImage: `url(${starsBg.src})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
  >
    <div className="absolute inset-0 bg-[radial-gradient(75%_75%_at_center_center,rgb(140,69,255,.5)_15%,rgb(14,0,36,.5)_78%,transparent)]"></div>
    <div className="absolute h-64 w-64 md:h-96 md:w-96 rounded-full border border-white/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
         style={{
           background: 'radial-gradient(50% 50% at 16.8% 18.3%, white, rgb(184,148,255) 37.7%, rgb(24,0,66))',
            boxShadow: '-20px -20px 50px rgba(255,255,255,0.5), -20px -20px 80px rgba(255,255,255,0.1), 0 0 50px rgb(140,69,255)'
         }}>
    </div>
    {/* Start Ring 1 */}
    <div className="absolute h-[390px] w-[390px] md:h-[590px] md:w-[590px] border border-white/20 opacity-20 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="absolute h-2 w-2 left-0 bg-white rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute h-2 w-2 left-1/2 bg-white rounded-full top-0 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute h-5 w-5 left-full border border-white rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center">
        <div className="h-2 w-2 bg-white rounded-full"></div>
      </div>
    </div>
    {/* End Ring 1 */}

    {/* Start Ring 2 */}
    <div className="absolute h-[484px] w-[484px] md:h-[784px] md:w-[784px] rounded-full border border-white/20  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed"></div>
    {/* End Ring 2 */}

    {/* Start Ring 3 */}
    <div className="absolute h-[584px] w-[584px] md:h-[984px] md:w-[984px] rounded-full border border-white opacity-20  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    <div className="absolute h-2 w-2 left-0 bg-white rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
    <div className="absolute h-2 w-2 left-full bg-white rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
    </div>
    {/* End Ring 3 */}

    <div className="container relative mt-16">
      <h1 className="text-8xl md:text-[168px] md:leading-none font-semibold tracking-tighter bg-white bg-[radial-gradient(100%_100%_at_top_left,white,white,rgb(74,32,138,.5))] text-transparent bg-clip-text text-center">
        AI SEO
      </h1>
      <p className="text-lg md:text-xl text-white/80 mt-5 text-center max-w-xl mx-auto">
        Elevate your site's visibility effortlessly with AI, where smart technology meets user-friendly SEO tools
      </p>
      <div className="mt-5 flex justify-center">
        <Button>
          Join Waitlist
        </Button>
      </div>
    </div>
  </section>
  );
};