import React from 'react';
import GalleryItem from './GalleryItem';

const animals = [
  {
    title: "Black Jaguar",
    description: "The apex predator of the Amazon. Known for its melanistic coat, this elusive cat symbolizes the shadow and power of the deep jungle.",
    image: "https://images.unsplash.com/photo-1534188753412-3e26d0d61c56?auto=format&fit=crop&q=80&w=2000",
    aspectRatio: "1/1.2"
  },
  {
    title: "Mountain Gorilla",
    description: "Found in the volcanic slopes of Rwanda, these gentle giants represent the soul of the African rainforest.",
    image: "https://images.unsplash.com/photo-1544393699-52e1e9444b0f?auto=format&fit=crop&q=80&w=2000",
    aspectRatio: "1/1.4"
  },
  {
    title: "Scarlet Macaw",
    description: "A burst of primary colors against the emerald canopy. These intelligent birds are the vibrant messengers of the tropical sun.",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30ebe3?auto=format&fit=crop&q=80&w=2000",
    aspectRatio: "1/1"
  },
  {
    title: "Bengal Tiger",
    description: "The fire of the Indian mangroves. Every stripe is a unique signature of evolution, a masterclass in stealth.",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&q=80&w=2000",
    aspectRatio: "1/1.5"
  },
  {
    title: "Clouded Leopard",
    description: "A ghost of the Himalayan foothills. Its distinctive large 'clouds' provide perfect camouflage.",
    image: "https://images.unsplash.com/photo-1547407139-3c921a66005c?auto=format&fit=crop&q=80&w=2000",
    aspectRatio: "1/1.2"
  },
  {
    title: "Snow Lynx",
    description: "The light-footed hunter of the frozen peaks. A testament to nature's ability to adapt and thrive.",
    image: "https://images.unsplash.com/photo-1518018335017-d7488960012e?auto=format&fit=crop&q=80&w=2000",
    aspectRatio: "1/1.3"
  }
];

const Gallery = () => {
  return (
    <section id="explore" className="py-[20vh] px-[5vw] w-full bg-jungle-dark overflow-hidden">
      <div className="max-w-[1400px] mx-auto mb-[30vh] flex flex-col items-center">
        <span className="text-jungle-green uppercase tracking-[1em] text-[10px] md:text-xs mb-4">Selected Archives</span>
        <h1 className="font-jungle text-[clamp(4rem,15vw,12rem)] leading-[0.8] text-jungle-accent m-0 text-center">
          Wild <br /> <span className="text-white">Portfolio</span>
        </h1>
        <div className="w-1 h-24 bg-gradient-to-b from-jungle-accent/50 to-transparent mt-16" />
      </div>
      
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-[10vw] gap-y-[40vh]">
        {animals.map((animal, i) => (
          <GalleryItem 
            key={animal.title} 
            {...animal} 
            index={i} 
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
