import { BOOK_TALKS } from '@/lib/talks';

/** 出版記念対談の動画をまとめて並べる（トップの実践・対談と、本のページで使う） */
export function TalkSeries({ head = true }: { head?: boolean }) {
  const s = BOOK_TALKS;
  return (
    <div className="tseries">
      {head && (
        <div className="ts-head">
          <span className="ts-k">対談・全{s.videos.length}本</span>
          <b>{s.title}</b>
          <span className="ts-who">
            {s.who}（{s.channel}）
          </span>
        </div>
      )}
      <ul className="ts-list">
        {s.videos.map((v) => (
          <li key={v.videoId}>
            <a href={`https://www.youtube.com/watch?v=${v.videoId}`}>
              <span className="vthumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${v.videoId}/${v.frame}.jpg`} alt="" loading="lazy" />
                <span className="play" aria-hidden />
              </span>
              <span className="ts-no">{v.no}</span>
              <b>{v.title}</b>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
