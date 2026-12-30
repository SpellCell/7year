import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, CalendarHeart, CloudRain, Flower2, Heart, Leaf, Music2, Pause, Play, Snowflake, Sparkles, Sun, Volume2, X } from 'lucide-react';
import { chapters, littleWords, littleWordMeanings, seasonDefinitions } from './data.js';
import { useRelationshipTime } from './hooks.js';

const icons = { snowflake: Snowflake, flower: Flower2, sun: Sun, 'cloud-rain': CloudRain, leaf: Leaf };
const stars = Array.from({ length: 46 }, (_, i) => ({ id:i, x:(i*37.7+8)%100, y:(i*61.3+5)%100, delay:(i%9)*.4, size:i%6===0?3:2 }));

function Starfield() {
  return <div className="starfield" aria-hidden="true">
    {stars.map(s => <i key={s.id} className="star" style={{left:s.x+'%',top:s.y+'%',animationDelay:s.delay+'s',width:s.size,height:s.size}} />)}
    <div className="aurora aurora-a"/><div className="aurora aurora-b"/>
    <div className="cloud cloud-a"/><div className="cloud cloud-b"/>
  </div>;
}

function TimerSection() {
  const t = useRelationshipTime();
  return <section className="section" id="time">
    <div className="section-heading">
      <span className="eyebrow">A little measure of forever</span>
      <h2>Look how far <em>we’ve come.</em></h2>
      <p>Every second since the day our story began.</p>
    </div>
    <motion.div className="glass-card elapsed-card" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
      <div className="card-kicker"><CalendarHeart size={15}/> SINCE 28 DECEMBER 2019</div>
      <div className="duration">
        <div><strong>{t.years}</strong><span>years</span></div><b>·</b>
        <div><strong>{t.months}</strong><span>months</span></div><b>·</b>
        <div><strong>{t.days}</strong><span>days</span></div>
      </div>
      <div className="live-clock"><span>{t.totalDays.toLocaleString()} days</span><i>·</i><span>{t.totalHours.toLocaleString()} hours</span><i>·</i><span>{t.totalMinutes.toLocaleString()} minutes</span><i>·</i><span className="seconds">{String(t.seconds).padStart(2,'0')} seconds</span></div>
    </motion.div>
    <div className="season-grid">
      {seasonDefinitions.map((s,i) => { const Icon=icons[s.icon]; return <motion.div className="glass-card season-card" key={s.key} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} transition={{delay:i*.07}} viewport={{once:true}}>
        <div className="season-icon"><Icon size={19}/></div><strong>{t.seasons[s.key]}</strong><span>{s.label}</span><small>{s.note}</small>
      </motion.div>; })}
    </div>
    <p className="season-footnote">Season counts follow a five-season calendar: winter (Dec–Feb), spring (Mar–Apr), summer (May–Jun), monsoon (Jul–Sep) and autumn (Oct–Nov). Each count marks a season that began during our story.</p>
  </section>;
}

function useNearViewport(rootMargin='700px') {
  const targetRef = useRef(null);
  const [isNear,setIsNear] = useState(false);
  useEffect(()=>{
    const node=targetRef.current;
    if(!node || isNear) return;
    if(typeof IntersectionObserver==='undefined'){setIsNear(true);return;}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        setIsNear(true);
        observer.disconnect();
      }
    },{rootMargin});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[isNear,rootMargin]);
  return [targetRef,isNear];
}

function FloatingFilmStrip() {
  const videos = useRef([]);
  const [stageRef,isNear] = useNearViewport('700px');
  const [rotation,setRotation] = useState(0);
  const drag = useRef(null);
  const onFilmPointerDown = event => {
    drag.current={x:event.clientX,rotation};
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onFilmPointerMove = event => {
    if(!drag.current) return;
    const delta=event.clientX-drag.current.x;
    setRotation(drag.current.rotation+delta*.55);
  };
  const onFilmPointerUp = () => { drag.current=null; };
  return <section className="film-strip-section" id="our-film" ref={stageRef}>
    <div className="section-heading">
      <span className="eyebrow">A few moments in motion</span>
      <h2>Five moments, <em>one little universe.</em></h2>
      <p>Little pieces of you, circling back forever.</p>
    </div>
    <div className="film-orbit-stage" onPointerDown={onFilmPointerDown} onPointerMove={onFilmPointerMove} onPointerUp={onFilmPointerUp} onPointerCancel={onFilmPointerUp}>
      <div className="film-orbit-halo" aria-hidden="true"/>
      <div className="film-orbit-ring" style={{animationDelay:(-((rotation%360+360)%360)/360*28)+'s'}}>
        {[1,2,3,4,5].map((number,index)=><div className="film-orbit-card" key={number} style={{'--film-angle':(index*72)+'deg'}}>
          <div className="film-orbit-holes" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i}/>)}</div>
          <div className="film-orbit-screen">
            <video ref={el=>videos.current[index]=el} src={isNear?'/video/'+number+'.mp4':undefined} autoPlay={isNear} muted loop playsInline preload={isNear?'auto':'none'}/>
            <span className="film-orbit-glass" aria-hidden="true"/>
          </div>
          <div className="film-orbit-holes film-orbit-holes-bottom" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i}/>)}</div>
        </div>)}
      </div>
      <div className="film-orbit-caption"><span/> YOUR LITTLE FILM <span/></div>
    </div>
  </section>;
}

function HeartWords() {
  const [active,setActive]=useState(null);
  return <section className="section heart-section" id="little-things">
    <div className="section-heading"><span className="eyebrow">Your very own vocabulary</span><h2>Some words only <em>we understand.</em></h2><p>Tap a little word. You know why it matters.</p></div>
    <div className="heart-stage">
      <motion.div className="heart-halo" animate={{scale:[1,1.12,1],opacity:[.35,.65,.35]}} transition={{duration:4,repeat:Infinity}}/>
      <motion.div className="glass-heart" animate={{y:[0,-9,0],rotate:[-1.5,1.5,-1.5]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}>
        <svg className="heart-shape" viewBox="0 0 340 310" role="img" aria-label="Translucent blue glass heart">
          <defs>
            <linearGradient id="heartFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b9edff" stopOpacity=".56"/><stop offset=".48" stopColor="#6caeea" stopOpacity=".3"/><stop offset="1" stopColor="#a99aff" stopOpacity=".42"/></linearGradient>
            <linearGradient id="heartStroke" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0fbff" stopOpacity=".9"/><stop offset="1" stopColor="#9dcaff" stopOpacity=".35"/></linearGradient>
            <filter id="heartBlur"><feGaussianBlur stdDeviation="9"/></filter>
          </defs>
          <path d="M170 286 C145 263 25 172 25 92 C25 22 116 3 170 77 C224 3 315 22 315 92 C315 172 195 263 170 286Z" fill="#6cbfff" opacity=".2" filter="url(#heartBlur)"/>
          <path d="M170 286 C145 263 25 172 25 92 C25 22 116 3 170 77 C224 3 315 22 315 92 C315 172 195 263 170 286Z" fill="url(#heartFill)" stroke="url(#heartStroke)" strokeWidth="2"/>
          <path d="M76 73 C91 36 135 42 157 72" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round"/>
          <path d="M54 112 C57 83 68 67 86 59" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="3" strokeLinecap="round"/>
        </svg>
        <div className="word-cloud">
          {littleWords.map((word,i)=>{
            const positions = [
              [25,13],[50,9],[75,13],
              [17,28],[39,27],[61,27],[83,28],
              [13,44],[38,44],[62,44],[87,44],
              [20,60],[40,60],[60,60],[80,60],
              [31,75],[50,77],[69,75],
              [50,91]
            ];
            const [left,top] = positions[i];
            return <motion.button key={word+i} style={{left:left+'%',top:top+'%'}} className={'heart-word '+(active===i?'selected':'')} onClick={()=>setActive(active===i?null:i)} whileHover={{scale:1.1}} whileTap={{scale:.9}} animate={{y:[0,i%2?-2:2,0]}} transition={{duration:2.6+i%3,repeat:Infinity,delay:i*.1}}>{word}</motion.button>;
          })}
        </div>
      </motion.div>
      <AnimatePresence mode="wait">{active!==null&&<motion.div className="word-whisper" key={active} initial={{opacity:0,y:8,scale:.94}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-5}}><Sparkles size={14}/><span>{littleWords[active]} — {littleWordMeanings[littleWords[active]] || 'a tiny word, a whole memory.'}</span></motion.div>}</AnimatePresence>
      <span className="heart-hint">made of a thousand little conversations</span>
    </div>
  </section>;
}

function MemoryWheel() {
  const [active,setActive] = useState(0);
  const images = Array.from({length:16},(_,i)=>i+1);
  useEffect(()=>{
    const timer = window.setInterval(()=>setActive(v=>(v+1)%images.length),2000);
    return ()=>window.clearInterval(timer);
  },[]);
  const touchStartX = useRef(null);
  const move = direction => setActive(v=>(v+direction+images.length)%images.length);
  const handleWheelTouchStart = event => { touchStartX.current=event.touches[0].clientX; };
  const handleWheelTouchEnd = event => {
    if(touchStartX.current!==null){
      const delta=event.changedTouches[0].clientX-touchStartX.current;
      if(Math.abs(delta)>45) move(delta<0?1:-1);
    }
    touchStartX.current=null;
  };
  return <section className="section memory-wheel-section" id="memories">
    <div className="section-heading">
      <span className="eyebrow">Sixteen little glimpses</span>
      <h2>Versions of u which <em>I have in my mind.</em></h2>
      <p>Every frame, a favourite kind of beautiful.</p>
    </div>
    <div className="memory-wheel" onTouchStart={handleWheelTouchStart} onTouchEnd={handleWheelTouchEnd}>
      <div className="wheel-orbit" aria-hidden="true"/>
      <div className="wheel-glow" aria-hidden="true"/>
      {[-2,-1,0,1,2].map(offset=>{
        const index=(active+offset+images.length)%images.length;
        return <button key={index} className={'wheel-card wheel-card-'+offset+' '+(offset===0?'is-active':'')} style={{left:(50+offset*19)+'%'}} onClick={()=>setActive(index)} aria-label={`Show memory ${index+1}`}>
          <span className="wheel-card-glass"/>
          <img src={`/images/her/${index+1}.jpg`} alt={`Memory ${index+1}`} loading="eager" decoding="async" fetchPriority={offset===0?'high':'auto'}/>
        </button>;
      })}
    </div>
    <p className="wheel-caption">A little orbit of memories, always coming back to you. ♡</p>
  </section>;
}

function VintageTV() {
  const [tvRef,isNear] = useNearViewport('700px');
  return <section className="tv-section" id="memory-film" ref={tvRef}>
    <div className="section-heading">
      <span className="eyebrow">A little moving memory</span>
      <h2>One more moment to <em>keep forever.</em></h2>
      <p>A tiny film, playing just for us.</p>
    </div>
    <div className="tv-scene">
      <div className="tv-photo-wrap">
        <div className="tv-zoom-stage">
          <img className="tv-photo" src="/images/gettyimages-2196173415-640x640.jpg" alt="A vintage television in a mysterious forest" />
          <div className="tv-video-window">
            <video className="tv-video" src={isNear?"/music/ascii_horror_video_2.mp4":undefined} autoPlay={isNear} muted loop playsInline preload={isNear?'auto':'none'} aria-label="A looping anniversary memory video" />
            <span className="tv-glass-glare" aria-hidden="true"/>
            <span className="tv-scanlines" aria-hidden="true"/>
          </div>
        </div>
      </div>
      <span className="tv-caption">A little piece of us, on repeat ♡</span>
    </div>
  </section>;
}

function Letter() {
  const [open,setOpen]=useState(false);
  const [chapter,setChapter]=useState(0);
  const swipeStart=useRef(null);
  const handleSwipeStart=(event)=>{
    if(event.pointerType==='mouse') return;
    swipeStart.current={x:event.clientX,y:event.clientY};
  };
  const handleSwipeEnd=(event)=>{
    const start=swipeStart.current;
    swipeStart.current=null;
    if(!start || event.pointerType==='mouse') return;
    const dx=event.clientX-start.x;
    const dy=event.clientY-start.y;
    if(Math.abs(dx)<45 || Math.abs(dx)<Math.abs(dy)*1.25) return;
    setChapter(value=>dx<0?Math.min(chapters.length-1,value+1):Math.max(0,value-1));
  };
  const close=()=>setOpen(false);
  const current=chapters[chapter];
  return <section className="section letter-section" id="letter">
    <div className="section-heading"><span className="eyebrow">A note from my heart</span><h2>There’s something <em>I kept for you.</em></h2><p>Four little chapters. One very long story.</p></div>
    <motion.button className="envelope-button" onClick={()=>{setChapter(0);setOpen(true);}} whileHover={{y:-8,rotate:-2}} whileTap={{scale:.96}} aria-label="Open your love letter">
      <span className="sparkle-left">✦</span><span className="envelope"><span className="envelope-flap"/><span className="envelope-paper">♡</span><span className="wax-seal">♡</span></span>
      <span className="envelope-caption">A letter, just for you</span><span className="envelope-open">tap to open ↗</span><span className="sparkle-right">✧</span>
    </motion.button>
    <AnimatePresence>{open&&<motion.div className="letter-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <div className="letter-backdrop" onClick={close}/>
      <motion.article className="letter-paper" initial={{y:45,opacity:0,scale:.96}} animate={{y:0,opacity:1,scale:1}} exit={{y:25,opacity:0,scale:.97}} transition={{type:'spring',damping:25}}>
        <button className="letter-close" onClick={close} aria-label="Close letter"><X size={19}/></button>
        <div className="letter-topline"><span className="letter-date"><span className="status-dot"/> 28 DEC 2026</span><span className="letter-dedication">A NOTE FOR MY FAVOURITE PERSON</span></div>
        <div className="chapter-swipe-area" onPointerDown={handleSwipeStart} onPointerUp={handleSwipeEnd} onPointerCancel={()=>{swipeStart.current=null;}}>
          <AnimatePresence mode="wait"><motion.div className="chapter-content" key={current.number} initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-16}} transition={{duration:.22}}>
            <span className="chapter-number">CHAPTER {current.number}</span><h2>{current.title}</h2><h3>{current.subtitle}</h3><p>{current.body}</p><blockquote>{current.note}</blockquote>
          </motion.div></AnimatePresence>
        </div>
        <div className="letter-controls"><button onClick={()=>setChapter(v=>Math.max(0,v-1))} disabled={chapter===0}><ArrowLeft size={15}/> Previous</button>
          {chapter<chapters.length-1?<button className="next-chapter" onClick={()=>setChapter(v=>Math.min(chapters.length-1,v+1))}>Next chapter <ArrowRight size={15}/></button>:<button className="next-chapter" onClick={close}>Keep this close ♡</button>}
        </div><div className="letter-signoff">always, yours ♡</div>
      </motion.article>
    </motion.div>}</AnimatePresence>
  </section>;
}

export default function App() {
  const audioRef=useRef(null);
  const perfectAudioRef=useRef(null);
  const [activeSong,setActiveSong]=useState('zaalima');
  const [playing,setPlaying]=useState(false);
  const [showMusicGate,setShowMusicGate]=useState(false);
  const [volume,setVolume]=useState(0.72);
  const [currentTime,setCurrentTime]=useState(0);
  const [duration,setDuration]=useState(0);
  const [playerPosition,setPlayerPosition]=useState(null);
  const dragState=useRef(null);
  const songTouchStart=useRef(null);
  const pointerSwipeStart=useRef(null);
  const manualSongChoice=useRef(false);
  const slideshowActive=useRef(false);
  const songMeta={zaalima:{title:'Zaalima',artist:'Arijit Singh',src:'/music/zaalima-full.mp3',cover:'/music/cropped_circle_image.png'},perfect:{title:'Perfect',artist:'Ed Sheeran',src:'/music/Ed%20Sheeran%20-%20Perfect%20(Lyrics)%2048KBPS.mp3',cover:'/images/perfect.png'}};
  const activeAudio=()=>activeSong==='perfect'?perfectAudioRef.current:audioRef.current;
  const chooseSong=async(next,shouldPlay=true)=>{
    manualSongChoice.current=true;
    if(next===activeSong) return;
    const old=activeAudio();
    const wasPlaying=shouldPlay && old && !old.paused;
    if(old) old.pause();
    setActiveSong(next);
    setCurrentTime(0);
    setDuration(0);
    const target=next==='perfect'?perfectAudioRef.current:audioRef.current;
    if(target){target.volume=volume;if(wasPlaying){try{await target.play();setPlaying(true);}catch{setPlaying(false);}}else setPlaying(false);}
  };
  const handleSongTouchStart=e=>{songTouchStart.current=e.touches[0].clientX;};
  const handleSongTouchEnd=e=>{if(songTouchStart.current===null)return;const dx=e.changedTouches[0].clientX-songTouchStart.current;if(Math.abs(dx)>35)chooseSong(dx<0?'perfect':'zaalima');songTouchStart.current=null;};
  const handlePlayerPointerDown=e=>{if(e.pointerType==='touch')pointerSwipeStart.current={x:e.clientX,y:e.clientY};startPlayerDrag(e);};
  const handlePlayerPointerUp=e=>{stopPlayerDrag(e);if(e.pointerType==='touch'&&pointerSwipeStart.current){const dx=e.clientX-pointerSwipeStart.current.x;const dy=e.clientY-pointerSwipeStart.current.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.15)chooseSong(dx<0?'perfect':'zaalima');}pointerSwipeStart.current=null;};
  const startPlayerDrag=(event)=>{
    if(event.pointerType==='touch' || event.target.closest('button,input,label,a')) return;
    const rect=event.currentTarget.getBoundingClientRect();
    dragState.current={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,left:rect.left,top:rect.top,moved:false};
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const movePlayerDrag=(event)=>{
    const drag=dragState.current;
    if(!drag || drag.pointerId!==event.pointerId) return;
    if(Math.abs(event.clientX-drag.startX)+Math.abs(event.clientY-drag.startY)>3) drag.moved=true;
    if(!drag.moved) return;
    const rect=event.currentTarget.getBoundingClientRect();
    const left=Math.max(0,Math.min(window.innerWidth-rect.width,drag.left+event.clientX-drag.startX));
    const top=Math.max(0,Math.min(window.innerHeight-rect.height,drag.top+event.clientY-drag.startY));
    setPlayerPosition({left,top});
  };
  const stopPlayerDrag=(event)=>{
    if(dragState.current?.pointerId===event.pointerId) dragState.current=null;
  };
  useEffect(()=>{
    const hero=document.getElementById('home');
    if(!hero) return;
    let shown=false;
    const checkHeroExit=()=>{
      if(!shown && hero.getBoundingClientRect().bottom<=window.innerHeight*0.18){
        shown=true;
        setShowMusicGate(true);
        window.removeEventListener('scroll',checkHeroExit);
      }
    };
    window.addEventListener('scroll',checkHeroExit,{passive:true});
    checkHeroExit();
    return ()=>window.removeEventListener('scroll',checkHeroExit);
  },[]);
  useEffect(()=>{
    if(!showMusicGate) return;
    const previous=document.body.style.overflow;
    document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=previous;};
  },[showMusicGate]);
  useEffect(()=>{
    const section=document.getElementById('memories');
    if(!section) return;
    const check=async()=>{
      const r=section.getBoundingClientRect();
      const inside=r.top<window.innerHeight*.72 && r.bottom>window.innerHeight*.28;
      if(inside && !slideshowActive.current){
        slideshowActive.current=true;
        manualSongChoice.current=false;
        const wasPlaying=audioRef.current && !audioRef.current.paused;
        if(audioRef.current) audioRef.current.pause();
        setActiveSong('perfect');
        setCurrentTime(0);
        setDuration(0);
        if(wasPlaying && perfectAudioRef.current){perfectAudioRef.current.volume=volume;try{await perfectAudioRef.current.play();setPlaying(true);}catch{setPlaying(false);}}
      }else if(!inside && slideshowActive.current){
        slideshowActive.current=false;
        manualSongChoice.current=false;
        const wasPlaying=perfectAudioRef.current && !perfectAudioRef.current.paused;
        if(perfectAudioRef.current) perfectAudioRef.current.pause();
        setActiveSong('zaalima');
        setCurrentTime(0);
        setDuration(0);
        if(wasPlaying && audioRef.current){audioRef.current.volume=volume;try{await audioRef.current.play();setPlaying(true);}catch{setPlaying(false);}}
      }
    };
    window.addEventListener('scroll',check,{passive:true});
    check();
    return ()=>window.removeEventListener('scroll',check);
  },[volume]);
  const startMusicGate=async()=>{
    const audio=audioRef.current;
    if(!audio) return;
    setActiveSong('zaalima');
    audio.volume=0.8;
    setVolume(0.8);
    try{
      await audio.play();
      setPlaying(true);
      setShowMusicGate(false);
    }catch{
      setPlaying(false);
    }
  };
  const toggleMusic=async()=>{
    const audio=activeAudio();
    if(!audio) return;
    audio.volume=volume;
    if(playing){audio.pause();setPlaying(false);return;}
    try { await audio.play(); setPlaying(true); } catch { setPlaying(false); }
  };
  return <main className="app-shell">
    <Starfield/>
    <audio ref={audioRef} src="/music/zaalima-full.mp3" preload="metadata" onLoadedMetadata={e=>{if(activeSong==='zaalima')setDuration(e.currentTarget.duration||0);}} onTimeUpdate={e=>{if(activeSong==='zaalima')setCurrentTime(e.currentTarget.currentTime);}} onPause={()=>{if(activeSong==='zaalima' && activeSong!=='perfect')setPlaying(false);}} onPlay={()=>{if(activeSong==='zaalima')setPlaying(true);}}/>
    <audio ref={perfectAudioRef} src="/music/Ed%20Sheeran%20-%20Perfect%20(Lyrics)%2048KBPS.mp3" preload="none" onLoadedMetadata={e=>{if(activeSong==='perfect')setDuration(e.currentTarget.duration||0);}} onTimeUpdate={e=>{if(activeSong==='perfect')setCurrentTime(e.currentTarget.currentTime);}} onPause={()=>{if(activeSong==='perfect')setPlaying(false);}} onPlay={()=>{if(activeSong==='perfect')setPlaying(true);}}/>
    <aside id="music-player" className={'disc-player '+(playing?'is-playing':'')} aria-label="Song player. Swipe to change songs." onTouchStart={handleSongTouchStart} onTouchEnd={handleSongTouchEnd} style={playerPosition?{left:playerPosition.left,top:playerPosition.top,right:'auto',bottom:'auto'}:undefined} onPointerDown={handlePlayerPointerDown} onPointerMove={movePlayerDrag} onPointerUp={handlePlayerPointerUp} onPointerCancel={e=>{stopPlayerDrag(e);pointerSwipeStart.current=null;}}>
      <button className="disc-button" onClick={toggleMusic} aria-label={playing?'Pause '+songMeta[activeSong].title:'Play '+songMeta[activeSong].title}>
        <span className="disc-art"><span className="disc-ring ring-one"/><span className="disc-ring ring-two"/><span className="disc-label"><img src={songMeta[activeSong].cover} alt={songMeta[activeSong].title+' album cover'}/></span></span>
        <span className="disc-play-icon">{playing?<Pause size={16} fill="currentColor"/>:<Play size={16} fill="currentColor"/>}</span>
      </button>
      <div className="disc-details"><div className="disc-heading"><span>OUR SONGS</span><b>{playing?'NOW PLAYING':'CHOOSE A SONG'}</b></div><strong>{songMeta[activeSong].title}</strong><small>{songMeta[activeSong].artist}</small>
        <div className="song-switch"><button onClick={()=>chooseSong('zaalima')} className={activeSong==='zaalima'?'selected':''}>Zaalima</button><span>·</span><button onClick={()=>chooseSong('perfect')} className={activeSong==='perfect'?'selected':''}>Perfect</button><span className="song-swipe-hint">swipe ↔</span></div>
        <input className="seek-control" aria-label="Seek through song" type="range" min="0" max={duration||0} step="0.1" value={Math.min(currentTime,duration||0)} disabled={!duration} onChange={e=>{const next=Number(e.target.value);setCurrentTime(next);const audio=activeAudio();if(audio)audio.currentTime=next;}}/>
        <div className="track-time"><span>{Math.floor(currentTime/60)}:{String(Math.floor(currentTime%60)).padStart(2,'0')}</span><span>{Math.floor(duration/60)}:{String(Math.floor(duration%60)).padStart(2,'0')}</span></div>
        <label className="volume-control"><Volume2 size={14}/><input aria-label="Music volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={e=>{const v=Number(e.target.value);setVolume(v);audioRef.current.volume=v;perfectAudioRef.current.volume=v;}}/><span>{Math.round(volume*100)}%</span></label>
      </div>
    </aside>
    {showMusicGate&&<div className="music-gate-backdrop" role="dialog" aria-modal="true" aria-labelledby="music-gate-title">
      <div className="music-gate-vocabulary" aria-hidden="true">
        {Array.from({length:10},(_,copy)=>littleWords.map((word,index)=><span key={copy+'-'+index} style={{left:((index*31+copy*17)%96)+'%',top:((index*47+copy*23)%94)+'%',animationDelay:(-((index+copy*3)%13)*.7)+'s',fontSize:(12+((index+copy)%4)*3)+'px'}}>{word}</span>))}
      </div>
      <div className="music-gate-card">
        <span className="music-gate-eyebrow">Before you step inside</span>
        <div className="music-gate-record"><img src="/music/cropped_circle_image.png" alt="Zaalima record cover"/><span><Music2 size={18}/></span></div>
        <p className="music-gate-kicker">A little soundtrack for our story</p>
        <h2 id="music-gate-title">First, let’s play <em>our song.</em></h2>
        <p className="music-gate-copy">Press play, take a breath, and let the memories begin.</p>
        <button className="music-gate-play" onClick={startMusicGate}><Play size={17} fill="currentColor"/> Play Zaalima <span>80% volume</span></button>
        <small>The little universe opens after the music starts. ♡</small>
      </div>
    </div>}
    <nav className="top-nav"><a href="#home" className="brand-mark"><span>♡</span> 7 years of us</a></nav>
    <section className="hero" id="home">
      <motion.div className="orbit orbit-one" animate={{rotate:360}} transition={{duration:55,repeat:Infinity,ease:'linear'}}/>
      <motion.div className="orbit orbit-two" animate={{rotate:-360}} transition={{duration:72,repeat:Infinity,ease:'linear'}}/>
      <motion.div className="hero-heart" animate={{y:[0,-12,0],scale:[1,1.03,1]}} transition={{duration:4.5,repeat:Infinity,ease:'easeInOut'}}><Heart fill="url(#heroGradient)" stroke="#d8d3ff" strokeWidth="1"/><svg width="0" height="0"><defs><linearGradient id="heroGradient" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#9ce5ff"/><stop offset="1" stopColor="#9a8ae9"/></linearGradient></defs></svg><span>✦</span></motion.div>
      <div className="hero-copy"><motion.span className="eyebrow" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>A little universe, made for you</motion.span>
        <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.15}}>Oye Ratu,<br/><em>it’s seven years.</em><br/>Still us.</motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>28.12.2019 — and every little moment since.</motion.p>
        <motion.a href="#time" className="enter-link" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55}}>Enter our little universe <ArrowDown size={15}/></motion.a>
      </div><span className="hero-footnote"><Sparkles size={12}/> a story still being written</span>
    </section>
    <VintageTV/><TimerSection/><FloatingFilmStrip/><HeartWords/><MemoryWheel/><Letter/>
    <footer className="final-section"><div className="footer-stars">✦　·　✧　·　✦</div><Heart className="footer-heart" fill="currentColor" size={24}/><p className="eyebrow">The best is still ahead</p><h2>My favourite part is<br/><em>that it’s still us.</em></h2><p className="footer-note">Seven years behind us. A lifetime of little moments ahead.</p><div className="footer-date">28 · 12 · 2019 <span>♡</span> always</div></footer>
  </main>;
}