"import { useState } from 'react'"

import './App.css'

function App() {
  const daysOfWeek = [
    'sun', 'mon', 
    'tus', 'wed', 
    'thu', 'fri', 
    'sat'
  ];
  const months = [
    'JAN', 'FEB', 'MAR', 
    'APR', 'MAY', 'JUN', 
    'JUL', 'AUG', 'SEP', 
    'OCT', 'NOV', 'DEC'
  ];
  const $ = (id) => document.getElementById(id);
  const zeroPadding = (num) => String(num).padStart(2, '0');
  
  function clock(){
    const today = new Date();
    const h = today.getHours();
    const m = today.getMinutes();
    const s = today.getSeconds();
    const ampm = h < 11? 'AM' : 'PM';
    const day = today.getDay();
    const date = today.getDate();
    const month = today.getMonth();
    const year = today.getFullYear();

    $('hours').innerHTML = zeroPadding(h);
    $('min').innerHTML = zeroPadding(m);
    $('sec').innerHTML = zeroPadding(s);
    $('ampm').innerHTML = ampm;
    $(daysOfWeek.at(day - 1)).classList.remove('active');
    $(daysOfWeek.at(day)).classList.add('active');
    $('year').innerHTML = year;
    $('month').innerHTML = months[month];
    $('day').innerHTML = zeroPadding(date);
  }
  setInterval(clock, 400);

  return (
    <>
      <div className="clock">
        <div className="inside">
           <div className="day-of-week">
            <span id="sun" className="active">SUN</span>
            <span id="mon">MON</span>
            <span id="tus">TUS</span>
            <span id="wed">WED</span>
            <span id="thu">THU</span>
            <span id="fri">FRI</span>
            <span id="sat">SAT</span>
           </div>
           <br />
           <div className="time">
            <span id="hours">01</span>
            :
            <span id="min">01</span>
            :
            <span id="sec">01</span>
            <span id="ampm">AM</span>
           </div>
           <div className="date">
            <span className="icon">
              <img src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.pngegg.com%2Fen%2Fpng-nbkjk&psig=AOvVaw1-eezXGidYttk707aH-Kn0&ust=1758880384338000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCODD0aHS848DFQAAAAAdAAAAABAE" alt="cal"/>
            </span>
            <span id="year">2025</span>
            <span id="month">JAN</span>
            <span id="day">01</span>
           </div>
        </div>
      </div>
      
    </>
  )
 }

export default App
