// react hooks
import { useState, useEffect } from "react";
import { TiWeatherPartlySunny } from "react-icons/ti";
// icons
import { IoSettingsSharp } from "react-icons/io5";
import { LuMail } from "react-icons/lu";
import { FaPhoneAlt } from "react-icons/fa";

// 헤더 타이핑 문구
const typingText = "어서오세요:) Jiwoo's portfolio 에 오신 것을 환영합니다.";

// 현재 시간 함수
function formatNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 ${pad(now.getHours())}시 ${pad(now.getMinutes())}분 ${pad(now.getSeconds())}초`;
}

// 헤더 컴포넌트
function Header() {
  const [isPlaying, setIsPlaying] = useState(false); // BGM 재생 상태
  const [nowText, setNowText] = useState(formatNow); // 실시간 시계 문자열
  const [text, setText] = useState(""); // 타이핑 중인 텍스트
  const [isDone, setIsDone] = useState(false); // 한 문장 타이핑 완료 여부 (커서 숨김용)

  // 1초마다 현재 시각 갱신 (언마운트 시 인터벌 정리)
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setNowText(formatNow());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // 문장을 한 글자씩 타이핑한 뒤 잠시 대기하고 초기화해 반복 재생
  useEffect(() => {
    let index = 0;
    let timer;

    function typing() {
      if (index < typingText.length) {
        index += 1;
        setText(typingText.slice(0, index));
        setIsDone(false);
        timer = setTimeout(typing, 80);
      } else {
        setIsDone(true);
        timer = setTimeout(() => {
          index = 0;
          setText("");
          setIsDone(false);
          typing();
        }, 1500);
      }
    }

    typing();
    return () => clearTimeout(timer); // 클린업으로 중복 타이머 방지
  }, []);

  return (
    <header>
      {/* 최상단 상태 줄: 실시간 날짜/시간, 날씨 위젯, 설정 버튼 */}
      <div className="header-top flex f-jc-sb ai-c">
        <div className="today">{nowText}</div>
        <div className="flex ai-c">
          <button type="button" className="weather round-box-pill-sm flex ai-c">
            날씨:
            <span className="weather-icon">
              <TiWeatherPartlySunny />
            </span>
            <span className="temperaturer">7°C / 4°C</span>
          </button>
          <button
            type="button"
            className="settings round-box-pill-sm flex ai-c"
            aria-label="설정"
          >
            <IoSettingsSharp />
          </button>
        </div>
      </div>

      {/* 하단 유리 툴바: 좌측 액션 버튼군 & 우측 타이핑 카드 + BGM 토글 */}
      <div className="header-bottom flex f-jc-sb glass-box">
        <div className="flex ai-c g-1">
          <button
            type="button"
            className="btn pill"
            aria-label="이력서 다운로드"
          >
            이력서 다운로드
          </button>
          <button type="button" className="btn square" aria-label="이메일">
            <LuMail className="flex" />
          </button>
          <button type="button" className="btn square" aria-label="전화">
            <FaPhoneAlt className="flex" />
          </button>
        </div>

        <div className="flex ai-c g-1">
          {/* 타이핑 효과 영역 (완료 시 active 클래스로 커서 비표시) */}
          <div className="flex ai-c hero card pill">
            <p id="dynamic" className={isDone ? "active" : ""}>
              {text}
            </p>
          </div>
          {/* BGM 재생/정지 토글 버튼 (on 클래스 시 이퀄라이저 애니메이션 동작) */}
          <button
            type="button"
            className={`btn pill bgm ${isPlaying ? "on" : ""}`}
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-pressed={isPlaying}
            aria-label="BGM 재생 또는 정지"
          >
            <span className="bgm-bars" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="bgm-label">BGM</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
