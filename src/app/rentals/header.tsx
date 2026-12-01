'use client';
import Image from 'next/image';
export default function RentalsHeader() {
  return (
    <>
      <div className="text-3xl h-120 w-full relative">
        <Image
          alt="Rentals Image"
          src={'/images/rentals.jpg'}
          fill
          objectFit="cover"
          preload
        />
      </div>
      <div className="flex flex-col justify-center content-center text-center mx-auto max-w-7xl w-full px-2 md:px-4">
        <div>
          <h1 className="text-5xl w-full font-[Colluna] py-8">
            Host your next event at Museum of the Bible
          </h1>
          <p></p>
          <p>
            <span className="center-align">
              Located in the heart of Washington, DC, Museum of the Bible offers
              a striking, one-of-a-kind setting for corporate and nonprofit
              events, galas, and conferences. With soaring architecture,
              immersive exhibits, and a reception promenade overlooking the city
              skyline, it blends historic inspiration with refined
              sophistication, creating an unforgettable backdrop for any
              convening.
            </span>
          </p>
        </div>
      </div>
    </>
  );
}
