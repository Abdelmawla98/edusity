import './VideoPlayer.css';
import students_video from '../../assets/Students-video.mp4'

const VideoPlayer = ({playState, setPlayState}) => {
    console.log(playState);
  return (
    <div className={!playState?"VideoPlayer hide":"VideoPlayer"} onClick={()=>{setPlayState(false)}}>
        <video src={students_video} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer