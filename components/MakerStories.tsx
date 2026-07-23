import React from 'react';

interface MakerStoriesProps {
  imageUrl?: string;
  storyText?: string;
}

export default function MakerStories({
  imageUrl = 'https://res.cloudinary.com/udbteywo/image/upload/v1784810954/samples/cloudinary-group.jpg',
  storyText = 'Maker stories Maker stories Maker stories Maker stories Maker stories Maker stories Maker stories Maker stories Maker stories',
}: MakerStoriesProps) {
  return (
    <section className="flex gap-6 px-8 py-10">
      <div
        className="w-1/2 h-48 bg-[#c8bd7f] rounded-md bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
        role="img"
        aria-label="Maker story image"
      />
      <div className="w-1/2">
        <h2 className="font-serif text-lg mb-2">Maker stories</h2>
        <p className="text-sm leading-relaxed">{storyText}</p>
      </div>
    </section>
  );
}