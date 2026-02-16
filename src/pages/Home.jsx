import Hero from '../components/Hero';
import SEO from '../components/SEO';

const Home = () => {
    return (
        <div>
            <SEO
                title="Home"
                description="Organic Strokes by Indu Rao - Premium Henna Art & Workshops in Chennai. Book custom mehndi designs or learn the art from a professional."
            />
            <Hero />
        </div>
    );
};

export default Home;
