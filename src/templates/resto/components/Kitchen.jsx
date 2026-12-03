import { photos } from "../data/site";
import { menuById } from "../data/menu";
import { Photo } from "./ui";
import { Flame } from "./Illustrations";

// Four simple kitchen habits (sample copy), each pointing at dishes from the sample menu
const words = [
  { word: "Arang", meaning: "ayam dan bebek dibakar di atas bara sampai harum", dishes: [1, 7] },
  { word: "Ulek", meaning: "sambal diulek dari cabai segar setiap hari", dishes: [17, 9] },
  { word: "Santan", meaning: "kuah dan nasi gurih dimasak perlahan", dishes: [3, 15] },
  { word: "Hangat", meaning: "wedang dan kopi diseduh saat dipesan", dishes: [21, 23] },
];

const Kitchen = () => (
  <section aria-labelledby="dapur-title" className="relative py-20 md:py-32">
    <div className="shell grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
      <div data-rise-group className="md:col-span-6">
        <div className="bg-terra p-6 text-rice [container-type:inline-size] md:p-10">
          <p data-rise className="kicker !text-rice">
            Dari dapur kami
          </p>
          <h2 id="dapur-title" data-split className="display mt-6 text-[min(17cqi,6.4rem)] leading-[0.88]">
            Setiap Hidangan Punya Cerita.
          </h2>
        </div>
        <p data-rise className="dropcap mt-10 text-[1.05rem] leading-relaxed text-ink/85">
          Tidak ada resep rahasia. Hanya kebiasaan memasak di rumah yang kami bawa ke dapur: bara arang, cobek dan
          ulekan, santan yang dimasak sabar, dan minuman yang diseduh saat dipesan.
        </p>
      </div>

      <div className="relative md:col-span-5 md:col-start-8">
        <Photo
          photo={photos.flame}
          width={800}
          ratio={3 / 4}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[3/4]"
        />
        <div aria-hidden data-parallax="18" className="absolute -left-6 -top-8 hidden h-24 w-20 text-terra md:block">
          <Flame className="h-full w-full" />
        </div>
      </div>
    </div>

    <div className="shell mt-16 md:mt-24">
      <ul data-rise-group className="grid grid-cols-1 border-t border-terra/50 sm:grid-cols-2 lg:grid-cols-4">
        {words.map(({ word, meaning, dishes }, index) => (
          <li
            key={word}
            data-rise
            className={`border-b border-terra/50 py-7 sm:px-6 ${index % 2 ? "sm:border-l" : ""} ${index > 0 ? "lg:border-l" : "lg:pl-0"} sm:first:pl-0`}
          >
            <p className="font-sans text-xs tracking-label text-terra">0{index + 1}</p>
            <p className="mt-3 font-serif text-3xl italic">{word}</p>
            <p className="mt-2 text-sm leading-relaxed text-wood">{meaning}.</p>
            <p className="mt-4 font-serif text-sm italic text-terra">
              {dishes.map((id) => menuById[id].name).join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Kitchen;
