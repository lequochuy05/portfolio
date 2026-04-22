import Button from '../components/Button.jsx';

const Hero = () => {

    return (
        <section className="min-h-screen w-full flex flex-col xl:flex-row items-center justify-center relative c-space pt-24 sm:pt-36 pb-20" id="home">
            {/* Left side: Text Content */}
            <div className="w-full xl:w-1/2 flex flex-col gap-6 z-10 xl:pr-10">
                <p className="sm:text-4xl text-2xl font-medium text-white font-generalsans">
                    Hi, I am WucHuy <span className="waving-hand">👋</span>
                </p>
                <h1 className="hero_tag text-left text-gray_gradient xl:!text-7xl">
                    BACKEND <br/> DEVELOPMENT
                </h1>
                <p className="text-white-600 text-lg sm:text-xl max-w-xl">
                    I design and code backend systems, and I love what I do. Specializing in highly interactive and modern web applications.
                </p>
                
                <a href="#about" className="w-fit mt-5">
                    <Button name="Let's work together" isBeam containerClass="w-full sm:min-w-64" />
                </a>
            </div>
        </section>
    );
};

export default Hero;
