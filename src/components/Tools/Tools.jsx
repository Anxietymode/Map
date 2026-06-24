import React from 'react';
import { ToolsIcons } from '../../components/Header/java';
import './Tools.css';

function Tools() {
  return (
    <section id="tools" className="tools-grid-section">
      <h2 className="tools-grid-title">Your favourite tools</h2>
      <p className="tools-grid-subtitle">
        In risus nec molestie at in pulvinar tellus. At integer id condimentum gravida nisi nisl. 
        Sem vitae porttitor arcu congue sem erat et sit faucibus. Sollicitudin elit gravida tellus mattis porttitor.
      </p>

      <div className="tools-layout-wrapper">
        <div className="single-tool-card">
          <img src={ToolsIcons[0]} alt="Icon 1" className="single-tool-img" />
          <h4 className="single-tool-title">Sapien amet est</h4>
          <p className="single-tool-text">Viverra netus odio nunc ac nibh lorem iaculis. Orci facilisis habitasse cursus tempor et.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[1]} alt="Icon 2" className="single-tool-img" />
          <h4 className="single-tool-title">Tortor ornare</h4>
          <p className="single-tool-text">Nulla etiam mattis amet suspendisse lacus nulla sed urna ultricies.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[2]} alt="Icon 3" className="single-tool-img" />
          <h4 className="single-tool-title">Vel lacus</h4>
          <p className="single-tool-text">Porttitor quis lectus varius quis dolor morbi massa pellentesque.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[3]} alt="Icon 4" className="single-tool-img" />
          <h4 className="single-tool-title">Hendrerit blandit</h4>
          <p className="single-tool-text">A aliquam pharetra in nec vitae ultrices commodo placerat eget.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[4]} alt="Icon 5" className="single-tool-img" />
          <h4 className="single-tool-title">Enim risus turpis</h4>
          <p className="single-tool-text">Tristique dui vestibulum senectus ac duis etiam adipiscing sapien.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[5]} alt="Icon 6" className="single-tool-img" />
          <h4 className="single-tool-title">Aliquam lorem et</h4>
          <p className="single-tool-text">Suspendisse ultrices morbi iaculis sit lorem. Mauris nulla odio est a mi a sed gravida.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[6]} alt="Icon 7" className="single-tool-img" />
          <h4 className="single-tool-title">Sed aliquam lectus</h4>
          <p className="single-tool-text">Rhoncus ut montes quis eget vulputate. Id hac consectetur ornare neque.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[7]} alt="Icon 8" className="single-tool-img" />
          <h4 className="single-tool-title">Cursus diam</h4>
          <p className="single-tool-text">Feugiat consectetur eu commodo odio venenatis pretium libero. Volutpat ultricies nisl turpis id.</p>
        </div>

        <div className="single-tool-card">
          <img src={ToolsIcons[8]} alt="Icon 9" className="single-tool-img" />
          <h4 className="single-tool-title">Facilisi vel malesuada</h4>
          <p className="single-tool-text">Nibh cursus ultricies id neque proin urna vivamus bibendum. Quam sit platea integer sit.</p>
        </div>
      </div>
    </section>
  );
}

export default Tools;