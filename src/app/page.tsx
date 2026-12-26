import { MajorBento } from "@/components/ui/major-bento";
import { HomeViewport } from "@/components/ui/home-viewport";
import { Disclaimer } from "@/components/ui/disclaimer";
import { Star } from "@phosphor-icons/react/dist/ssr";

export default function Home() {
  return (
    <HomeViewport
      footer={
        <footer className="author-credits">
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Made by Yehia Elzokm</span>
          <a
            href="https://github.com/zzokm/fcai-course-explorer"
            target="_blank"
            rel="noopener noreferrer"
            className="github-star-btn"
          >
            <Star weight="fill" size={14} color="#eab308" className="star-icon" />
            <span>Star on GitHub</span>
          </a>
        </footer>
      }
    >
      <MajorBento />
      <div className="home-disclaimer">
        <Disclaimer />
      </div>
    </HomeViewport>
  );
}
