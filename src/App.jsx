import { useState } from 'react'
import viteLogo from '/vite.svg'
import {Container, Nav, Navbar, Row, Col} from 'react-bootstrap';
import { Routes, Route, useNavigate } from "react-router-dom";
import './App.css'
import Project from './routes/project.jsx';
import Logic from './routes/Logic.jsx';

function App() {
  return (
    <>
      <Header></Header>
      <Routes>
        <Route path="/"
          element={
            <>
              <Hero />
              <Experience />
              <Skills />
            </>
          }
        />
        <Route path="/project" element={<Project />} />
        <Route path="/logic" element={<Logic />} />
        <Route path="*" element={<div>404 page</div>}></Route>
      </Routes>

{/* 
    컴포넌트, 
    리액트 라우터 돔 > main에서 브라우저 추가, 뒤로가기 가능 */}

    </>
  )
}

function Header(props){
  let navigate = useNavigate();

  return(
    <>
      <div className='nav-box'>
        <Nav className='justify-content-end' variant="underline" defaultActiveKey="link-0">
          <Nav.Item>
            <Nav.Link onClick={()=>navigate('/')} eventKey="link-0">Main</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link onClick={()=>navigate('/Project')} eventKey="link-1">Projects</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link onClick={()=>navigate('/Logic')} eventKey="link-2">Logic</Nav.Link>
          </Nav.Item>
        </Nav>
        </div>
    </>
  )
}

function Hero(){
  return(
    <>
      <div className='hero'>
        <div className='cont-box'>
            <h1>NAYEON'S <br/>PORTFOLIO</h1>
            <p>
              안녕하세요.<br/>
              저는 7년차 퍼블리셔 권나연입니다.
              <br/><br/>
              하루라는 제한된 시간 안에서<br/>
              제가 가장 명확하게 보여줄 수 있는 것은<br/>
              React 기반 컴포넌트 설계와<br/>
              상태 관리 능력이라고 판단했습니다.
              <br/><br/>
              이 페이지는 디자인보다<br/>
              React로 구성된 구조와 흐름에<br/>
              중점을 두고 제작되었습니다.
            </p>
        </div>
      </div>
    </>
  )
}
function Experience(){
  return(
    <>
      <div className='cont-box'>
        <h2>WORK EXPERIENCE</h2>
        <p>2023.04 ~ 2024.02 일공일랩</p>
        <p>2019.06 ~ 2022.10 두들이즈</p>
        <p>2017.05 ~ 2018.11 리젠컴퍼니</p>
        <p>2016.02 ~ 2017.05 피엠디아카데미</p>
        <br></br>
        <h2>CERTIFICATE</h2>
        <p>2015.10 정보처리산업기사</p>
        <br></br>
        <h2>EDUCATION</h2>
        <p>2017.02 ~ 2017.03 JS 중급 과정 <span>더조은아카데미학원</span></p>
        <p>2016.12 ~ 2017.02 웹 퍼블리셔 실무 <span>모노라움</span></p>
      </div>
    </>
  )
}
function Skills(){
  return(
    <>
      <div className='skill-cont'>
        <div className='cont-box'>
          <ul className='skill-list'>
            <li>
              <img src="https://soyoung-lee.com/images/about/about_img_01.svg" alt=""></img>
              <strong>HTML5</strong>
            </li>
            <li>
              <img src="https://soyoung-lee.com/images/about/about_img_02.svg" alt=""></img>
              <strong>CSS3</strong>
            </li>
            <li>
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Sass_Logo_Color.svg" alt=""></img>
              <strong>SCSS</strong>
            </li>
            <li>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/W3C%C2%AE_Icon.svg/500px-W3C%C2%AE_Icon.svg.png" alt=""></img>
              <strong>웹 접근성</strong>
            </li>
            <li>
              <img src="https://e7.pngegg.com/pngimages/687/111/png-clipart-responsive-web-design-web-development-user-interface-design-user-experience-responsive-ui-web-design-user-interface-design.png" alt=""></img>
              <strong>반응형</strong>
            </li>
            <li>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/React_Logo_SVG.svg/330px-React_Logo_SVG.svg.png" alt=""></img>
              <strong>React</strong>
            </li>
            <li>
              <img src="https://soyoung-lee.com/images/about/about_img_03.svg" alt=""></img>
              <strong>JavaScript</strong>
            </li>
            <li>
              <img src="https://soyoung-lee.com/images/about/about_img_09.svg" alt=""></img>
              <strong>jQuery</strong>
            </li>
            <li>
              <img src="https://soyoung-lee.com/images/about/about_img_05.svg" alt=""></img>
              <strong>Bootstrap</strong>
            </li>
            <li>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Font_Awesome_5_brands_github.svg/500px-Font_Awesome_5_brands_github.svg.png" alt=""></img>
              <strong>Git</strong>
            </li>
            <li>
              <img src="https://soyoung-lee.com/images/about/about_img_04.svg" alt=""></img>
              <strong>figma</strong>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
