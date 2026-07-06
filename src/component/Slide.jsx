import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './style.css';

const Slide = () => {
  const [data, setData] = useState([]);

  // Load data (replace with API fetch or prop in a real app)
  useEffect(() => {
    const tvPlusData = {
      data: {
        shelf: {
          items: [
            {
              id: "umc.cmc.74o37kzay0yuuub8iumddjsg",
              title: "Your Friends & Neighbors",
              type: "Show",
              genres: [{ name: "Drama" }],
              extendedMetadata: { longNote: "Live your best lie." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/hjmYsl20uNCFQ9sqjiQIYw/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features221/v4/1c/b7/11/1cb711aa-1fbd-2540-e45d-b6d68075c0ea/97c0c19f-7a3c-4a76-ae3f-7e1a29654d7d.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/your-friends--neighbors/umc.cmc.74o37kzay0yuuub8iumddjsg",
            },
            {
              id: "umc.cmc.7518algxc4lsoobtsx30dqb52",
              title: "The Studio",
              type: "Show",
              genres: [{ name: "Comedy" }],
              extendedMetadata: { longNote: "Seth Rogen dives into the wild chaos of Hollywood in this all-star satire." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/5geoozRQUAjDnWF2KLHyJg/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/96/84/42/9684422a-c0a5-cee3-4f2d-6629774aa983/ad3bc62b-51bc-42ff-993c-978744adc711.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/the-studio/umc.cmc.7518algxc4lsoobtsx30dqb52",
            },
            {
              id: "umc.cmc.1pgdmfreds5kuzmeo3xii0746",
              title: "Government Cheese",
              type: "Show",
              genres: [{ name: "Comedy" }],
              extendedMetadata: { longNote: "A second chance is never simple." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/O4Dn87TcNpQcMjmCqWm1Fw/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/ac/4a/7d/ac4a7dd1-7ab3-26ae-d465-a8a79f5f1d52/9459c900-7392-43d3-a414-830969f19f46.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/government-cheese/umc.cmc.1pgdmfreds5kuzmeo3xii0746",
            },
            {
              id: "umc.cmc.1srk2goyh2q2zdxcx605w8vtx",
              title: "Severance",
              type: "Show",
              genres: [{ name: "Thriller" }],
              extendedMetadata: { longNote: "There’s more to work than life." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/EUeDAPovZrBtOcrP2Da5Lw/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/99/4b/48/994b48b4-1053-88a4-3176-a7cd98cd430e/56e57fd6-65b7-4dd4-b38e-dc58f703fb85.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/severance/umc.cmc.1srk2goyh2q2zdxcx605w8vtx",
            },
            {
              id: "tvs.sbd.7000",
              title: "MLS Season Pass",
              type: "Brand",
              genres: [],
              extendedMetadata: { longNote: "Watch every club, every match, live—all season long." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/b9/6c/68/b96c68d2-3728-e602-6e19-2ce0157335c1/284c3b0a-d043-4797-b7c8-23d6e8a981ab.png/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/b0/ed/85/b0ed85e2-e28f-a58c-67bf-34849c901838/c654767b-7d04-4501-98b1-7fb2b6b2d4f4.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/channel/mls-season-pass/tvs.sbd.7000",
            },
            {
              id: "umc.cmc.dzqzvmbvizbedk91cvrq5pvw",
              title: "Surface",
              type: "Show",
              genres: [{ name: "Mystery" }],
              extendedMetadata: { longNote: "Who do you trust when you can’t trust yourself?" },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/5tQkYfzU9bSMUol0GajO4w/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/fc/48/11/fc48112d-e5f1-08ba-226c-c81cf7480ec2/ceec2b38-2fab-4b7b-9da1-305e5f0a9f10.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/surface/umc.cmc.dzqzvmbvizbedk91cvrq5pvw",
            },
            {
              id: "umc.cmc.2prcvu6fnh4bue7d9iaswpsw7",
              title: "Dope Thief",
              type: "Show",
              genres: [{ name: "Crime" }],
              extendedMetadata: { longNote: "No one gets away clean." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/mlNnLrkeXFsJh7QVz4ZMsg/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/88/5d/5b/885d5b05-49c1-40b1-7e2b-ffcd231a0c22/e3c7788d-a1e0-4e3a-87f0-783318ebd18a.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/dope-thief/umc.cmc.2prcvu6fnh4bue7d9iaswpsw7",
            },
            {
              id: "edt.item.62327df1-6874-470e-98b2-a5bbeac509a2",
              title: "MLB Friday Night Baseball",
              type: "Room",
              genres: [],
              extendedMetadata: { longNote: "Live MLB games, every Friday." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/26/61/53/266153aa-dff9-740b-1972-4987f9e942ef/69fb18b2-c5b2-4396-8719-55e815525290.png/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/c9/52/6f/c9526f17-aec0-c5d5-2927-03e78ea6c62a/5b92d1c8-0223-4675-bfb5-596dd0596d29.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/room/edt.item.62327df1-6874-470e-98b2-a5bbeac509a2",
            },
            {
              id: "umc.cmc.vtoh0mn0xn7t3c643xqonfzy",
              title: "Ted Lasso",
              type: "Show",
              genres: [{ name: "Comedy" }],
              extendedMetadata: { longNote: "Kindness makes a comeback." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/ageP1PYyLi7UlNiWMva32Q/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features126/v4/b3/fa/77/b3fa7718-b692-ca56-87ce-5af818a447f7/955d54ab-6986-4e68-981d-b11df46a0029.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/show/ted-lasso/umc.cmc.vtoh0mn0xn7t3c643xqonfzy",
            },
            {
              id: "umc.cmc.26o403koqo2klixc0jtqy6tmc",
              title: "The Gorge",
              type: "Movie",
              genres: [{ name: "Thriller" }],
              extendedMetadata: { longNote: "The world’s most dangerous secret lies between them." },
              images: {
                shelfImage: { url: "https://is1-ssl.mzstatic.com/image/thumb/3pfG0GJkoI0OFlPiIDdvUQ/{w}x{h}.{f}", width: 3840, height: 2160 },
                channelSplashTall: { url: "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/77/db/bc/77dbbc7e-336a-38d8-323d-8af92f7d21a2/910d2485-44e1-4d72-995f-bd91ab7508bc.png/{w}x{h}tc.{f}", width: 1680, height: 3636 },
              },
              url: "https://tv.apple.com/us/movie/the-gorge/umc.cmc.26o403koqo2klixc0jtqy6tmc",
            },
          ],
        },
      },
    };
    setData(tvPlusData.data.shelf.items);
  }, []);

  if (!data.length) {
    return <div className="text-white text-center">Loading...</div>;
  }

  return (
    <section data-module-template="tv-plus-gallery" className="bg-white">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000, // Slide every 5 seconds
          disableOnInteraction: false, // Continue autoplay after user interaction
        }}
        spaceBetween={0}
        slidesPerView={1}
        loop={true} // Enable looping for continuous sliding
        className="gallery relative h-[700px]"
      >
        {data.map((item, index) => (
          <SwiperSlide key={item.id} className="flex justify-center">
            <div className="item-container mx-auto w-[1265px]">
              <a
                href={item.url}
                className="w-[1250px] hidden md:block bg-cover bg-center h-[700px]"
                style={{
                  backgroundImage: `url(${item.images.shelfImage.url.replace('{w}x{h}.{f}', `${item.images.shelfImage.width}x${item.images.shelfImage.height}.jpg`)})`,
                }}
                aria-label={`Stream now, ${item.title}`}
              >
                <div className="info-bottom bottom-[56px] left-[70px] items-center flex absolute max-xl:bottom-[120px] opacity-0 hover:opacity-100 transition-opacity duration-600">
                  <div className="bg-[#F5F5F7] rounded-full pt-[11px] pr-[21px] pb-[11px] pl-[21px] text-sm font-semibold">
                    {item.type === 'Brand' || item.type === 'Room' ? 'See the schedule' : 'Stream now'}
                  </div>
                  <p className="text-[20px] ml-[18px] text-white">
                    {item.genres[0]?.name && (
                      <>
                        <span>{item.genres[0].name}</span>
                        <span> · </span>
                      </>
                    )}
                    {item.extendedMetadata.longNote}
                  </p>
                </div>
              </a>
              <a
                href={item.url}
                className="w-full hidden max-md:block bg-cover bg-center h-[700px]"
                style={{
                  backgroundImage: `url(${item.images.channelSplashTall.url.replace('{w}x{h}tc.{f}', `${item.images.channelSplashTall.width}x${item.images.channelSplashTall.height}.jpg`)})`,
                }}
                aria-label={`Stream now, ${item.title}`}
              >
                <div className="info-bottom bottom-[56px] left-[20px] items-center flex absolute opacity-0 hover:opacity-100 transition-opacity duration-600">
                  <div className="bg-[#F5F5F7] rounded-full pt-[11px] pr-[21px] pb-[11px] pl-[21px] text-sm font-semibold">
                    {item.type === 'Brand' || item.type === 'Room' ? 'See the schedule' : 'Stream now'}
                  </div>
                  <p className="text-[16px] ml-[12px] text-white">
                    {item.genres[0]?.name && (
                      <>
                        <span>{item.genres[0].name}</span>
                        <span> · </span>
                      </>
                    )}
                    {item.extendedMetadata.longNote}
                  </p>
                </div>
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Slide;