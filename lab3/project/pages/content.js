import Link from 'next/link';
import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';


export default function Content() {
  return (
    <div className='cont'>
      <Link href="/">← На главную</Link>
      <h1>Задание по варианту 1</h1>
      <div className="slider">
      <AwesomeSlider>
        <div data-src="/images/html.jpg"></div>
        <div data-src="/images/css.jpg"></div>
        <div data-src="/images/js.webp"></div>
      </AwesomeSlider>
      </div>
    </div>
  );
}