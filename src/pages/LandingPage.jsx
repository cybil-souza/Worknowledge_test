
import React from 'react';
import navStyles from '../styles/Navbar.module.css';
import headerStyles from '../styles/Header.module.css'
import heroImage from '../assets/hero-img.png';
import howItWorks from '../assets/how-it-works.png';

const Navbar = () => {
  return (
    <nav className={`${navStyles.NavSettings} fixed top-4 left-0 right-0 z-50`}>
      <div className={` ${navStyles.NavRounder} mx-auto px-5 py-2.5 flex items-center justify-between`}>
        {/* Logo Section */}
        <div className="flex">
          <div className="">
            <svg width="200" height="50" viewBox="0 0 300 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_d_1_21)">
                <rect x="20" y="13" width="55" height="55" rx="27.5" fill="#2E4156"/>
                <path d="M34.2812 46.6406L38.8125 29H41.1875L40.9219 33.5469L36.0781 51.75H33.6094L34.2812 46.6406ZM30.8906 29L34.5625 46.5L34.8906 51.75H32.2656L27 29H30.8906ZM46.3281 46.4531L49.9531 29H53.8594L48.5938 51.75H45.9688L46.3281 46.4531ZM42.1094 29L46.5938 46.6875L47.25 51.75H44.7812L40.0156 33.5469L39.7656 29H42.1094Z" fill="white"/>
                <path d="M67.2656 29L64.8419 51.75H60.2656L52.807 33.5469L48.5938 51.75H44.7812L50.6856 29H54.6075L61.7656 46.4531L63.7656 29H67.2656Z" fill="white"/>
                </g>
                <path d="M97.5312 47.75L101.438 34.5938H103.844L103.188 38.5312L99.25 51.5H97.0938L97.5312 47.75ZM95.2344 34.5938L98.2812 47.8125L98.5312 51.5H96.125L91.5469 34.5938H95.2344ZM107.5 47.6562L110.453 34.5938H114.125L109.562 51.5H107.156L107.5 47.6562ZM104.25 34.5938L108.109 47.5938L108.594 51.5H106.438L102.453 38.5156L101.797 34.5938H104.25ZM115.969 43.2344V42.875C115.969 41.6562 116.146 40.526 116.5 39.4844C116.854 38.4323 117.365 37.5208 118.031 36.75C118.708 35.9688 119.531 35.3646 120.5 34.9375C121.479 34.5 122.583 34.2812 123.812 34.2812C125.052 34.2812 126.156 34.5 127.125 34.9375C128.104 35.3646 128.932 35.9688 129.609 36.75C130.286 37.5208 130.802 38.4323 131.156 39.4844C131.51 40.526 131.688 41.6562 131.688 42.875V43.2344C131.688 44.4531 131.51 45.5833 131.156 46.625C130.802 47.6667 130.286 48.5781 129.609 49.3594C128.932 50.1302 128.109 50.7344 127.141 51.1719C126.172 51.599 125.073 51.8125 123.844 51.8125C122.604 51.8125 121.495 51.599 120.516 51.1719C119.547 50.7344 118.724 50.1302 118.047 49.3594C117.37 48.5781 116.854 47.6667 116.5 46.625C116.146 45.5833 115.969 44.4531 115.969 43.2344ZM119.734 42.875V43.2344C119.734 43.9948 119.812 44.7135 119.969 45.3906C120.125 46.0677 120.37 46.6615 120.703 47.1719C121.036 47.6823 121.464 48.0833 121.984 48.375C122.505 48.6667 123.125 48.8125 123.844 48.8125C124.542 48.8125 125.146 48.6667 125.656 48.375C126.177 48.0833 126.604 47.6823 126.938 47.1719C127.271 46.6615 127.516 46.0677 127.672 45.3906C127.839 44.7135 127.922 43.9948 127.922 43.2344V42.875C127.922 42.125 127.839 41.4167 127.672 40.75C127.516 40.0729 127.266 39.474 126.922 38.9531C126.589 38.4323 126.161 38.026 125.641 37.7344C125.13 37.4323 124.521 37.2812 123.812 37.2812C123.104 37.2812 122.49 37.4323 121.969 37.7344C121.458 38.026 121.036 38.4323 120.703 38.9531C120.37 39.474 120.125 40.0729 119.969 40.75C119.812 41.4167 119.734 42.125 119.734 42.875ZM138.625 37.8125V51.5H134.859V34.5938H138.453L138.625 37.8125ZM143.797 34.4844L143.766 37.9844C143.536 37.9427 143.286 37.9115 143.016 37.8906C142.755 37.8698 142.495 37.8594 142.234 37.8594C141.589 37.8594 141.021 37.9531 140.531 38.1406C140.042 38.3177 139.63 38.5781 139.297 38.9219C138.974 39.2552 138.724 39.6615 138.547 40.1406C138.37 40.6198 138.266 41.1562 138.234 41.75L137.375 41.8125C137.375 40.75 137.479 39.7656 137.688 38.8594C137.896 37.9531 138.208 37.1562 138.625 36.4688C139.052 35.7812 139.583 35.2448 140.219 34.8594C140.865 34.474 141.609 34.2812 142.453 34.2812C142.682 34.2812 142.927 34.3021 143.188 34.3438C143.458 34.3854 143.661 34.4323 143.797 34.4844ZM149.953 27.5V51.5H146.172V27.5H149.953ZM160.453 34.5938L153.094 42.75L149.062 46.875L148.078 43.6875L151.125 39.9219L155.906 34.5938H160.453ZM156.719 51.5L151.234 43.5625L153.609 40.9219L161.078 51.5H156.719ZM166.578 38.2031V51.5H162.812V34.5938H166.359L166.578 38.2031ZM165.906 42.4219L164.688 42.4062C164.698 41.2083 164.865 40.1094 165.188 39.1094C165.521 38.1094 165.979 37.25 166.562 36.5312C167.156 35.8125 167.865 35.2604 168.688 34.875C169.51 34.4792 170.427 34.2812 171.438 34.2812C172.25 34.2812 172.984 34.3958 173.641 34.625C174.307 34.8438 174.875 35.2031 175.344 35.7031C175.823 36.2031 176.188 36.8542 176.438 37.6562C176.688 38.4479 176.812 39.4219 176.812 40.5781V51.5H173.031V40.5625C173.031 39.75 172.911 39.1094 172.672 38.6406C172.443 38.1615 172.104 37.8229 171.656 37.625C171.219 37.4167 170.672 37.3125 170.016 37.3125C169.37 37.3125 168.792 37.4479 168.281 37.7188C167.771 37.9896 167.339 38.3594 166.984 38.8281C166.641 39.2969 166.375 39.8385 166.188 40.4531C166 41.0677 165.906 41.724 165.906 42.4219ZM179.938 43.2344V42.875C179.938 41.6562 180.115 40.526 180.469 39.4844C180.823 38.4323 181.333 37.5208 182 36.75C182.677 35.9688 183.5 35.3646 184.469 34.9375C185.448 34.5 186.552 34.2812 187.781 34.2812C189.021 34.2812 190.125 34.5 191.094 34.9375C192.073 35.3646 192.901 35.9688 193.578 36.75C194.255 37.5208 194.771 38.4323 195.125 39.4844C195.479 40.526 195.656 41.6562 195.656 42.875V43.2344C195.656 44.4531 195.479 45.5833 195.125 46.625C194.771 47.6667 194.255 48.5781 193.578 49.3594C192.901 50.1302 192.078 50.7344 191.109 51.1719C190.141 51.599 189.042 51.8125 187.812 51.8125C186.573 51.8125 185.464 51.599 184.484 51.1719C183.516 50.7344 182.693 50.1302 182.016 49.3594C181.339 48.5781 180.823 47.6667 180.469 46.625C180.115 45.5833 179.938 44.4531 179.938 43.2344ZM183.703 42.875V43.2344C183.703 43.9948 183.781 44.7135 183.938 45.3906C184.094 46.0677 184.339 46.6615 184.672 47.1719C185.005 47.6823 185.432 48.0833 185.953 48.375C186.474 48.6667 187.094 48.8125 187.812 48.8125C188.51 48.8125 189.115 48.6667 189.625 48.375C190.146 48.0833 190.573 47.6823 190.906 47.1719C191.24 46.6615 191.484 46.0677 191.641 45.3906C191.807 44.7135 191.891 43.9948 191.891 43.2344V42.875C191.891 42.125 191.807 41.4167 191.641 40.75C191.484 40.0729 191.234 39.474 190.891 38.9531C190.557 38.4323 190.13 38.026 189.609 37.7344C189.099 37.4323 188.49 37.2812 187.781 37.2812C187.073 37.2812 186.458 37.4323 185.938 37.7344C185.427 38.026 185.005 38.4323 184.672 38.9531C184.339 39.474 184.094 40.0729 183.938 40.75C183.781 41.4167 183.703 42.125 183.703 42.875ZM203.406 47.75L207.312 34.5938H209.719L209.062 38.5312L205.125 51.5H202.969L203.406 47.75ZM201.109 34.5938L204.156 47.8125L204.406 51.5H202L197.422 34.5938H201.109ZM213.375 47.6562L216.328 34.5938H220L215.438 51.5H213.031L213.375 47.6562ZM210.125 34.5938L213.984 47.5938L214.469 51.5H212.312L208.328 38.5156L207.672 34.5938H210.125ZM226.594 27.5V51.5H222.812V27.5H226.594ZM238.172 51.8125C236.922 51.8125 235.792 51.6094 234.781 51.2031C233.781 50.7865 232.927 50.2083 232.219 49.4688C231.521 48.7292 230.984 47.8594 230.609 46.8594C230.234 45.8594 230.047 44.7812 230.047 43.625V43C230.047 41.6771 230.24 40.4792 230.625 39.4062C231.01 38.3333 231.547 37.4167 232.234 36.6562C232.922 35.8854 233.734 35.2969 234.672 34.8906C235.609 34.4844 236.625 34.2812 237.719 34.2812C238.927 34.2812 239.984 34.4844 240.891 34.8906C241.797 35.2969 242.547 35.8698 243.141 36.6094C243.745 37.3385 244.193 38.2083 244.484 39.2188C244.786 40.2292 244.938 41.3438 244.938 42.5625V44.1719H231.875V41.4688H241.219V41.1719C241.198 40.4948 241.062 39.8594 240.812 39.2656C240.573 38.6719 240.203 38.1927 239.703 37.8281C239.203 37.4635 238.536 37.2812 237.703 37.2812C237.078 37.2812 236.521 37.4167 236.031 37.6875C235.552 37.9479 235.151 38.3281 234.828 38.8281C234.505 39.3281 234.255 39.9323 234.078 40.6406C233.911 41.3385 233.828 42.125 233.828 43V43.625C233.828 44.3646 233.927 45.0521 234.125 45.6875C234.333 46.3125 234.635 46.8594 235.031 47.3281C235.427 47.7969 235.906 48.1667 236.469 48.4375C237.031 48.6979 237.672 48.8281 238.391 48.8281C239.297 48.8281 240.104 48.6458 240.812 48.2812C241.521 47.9167 242.135 47.401 242.656 46.7344L244.641 48.6562C244.276 49.1875 243.802 49.6979 243.219 50.1875C242.635 50.6667 241.922 51.0573 241.078 51.3594C240.245 51.6615 239.276 51.8125 238.172 51.8125ZM258.188 48V27.5H261.969V51.5H258.547L258.188 48ZM247.188 43.2344V42.9062C247.188 41.625 247.339 40.4583 247.641 39.4062C247.943 38.3438 248.38 37.4323 248.953 36.6719C249.526 35.901 250.224 35.3125 251.047 34.9062C251.87 34.4896 252.797 34.2812 253.828 34.2812C254.849 34.2812 255.745 34.4792 256.516 34.875C257.286 35.2708 257.943 35.8385 258.484 36.5781C259.026 37.3073 259.458 38.1823 259.781 39.2031C260.104 40.2135 260.333 41.3385 260.469 42.5781V43.625C260.333 44.8333 260.104 45.9375 259.781 46.9375C259.458 47.9375 259.026 48.8021 258.484 49.5312C257.943 50.2604 257.281 50.8229 256.5 51.2188C255.729 51.6146 254.828 51.8125 253.797 51.8125C252.776 51.8125 251.854 51.599 251.031 51.1719C250.219 50.7448 249.526 50.1458 248.953 49.375C248.38 48.6042 247.943 47.6979 247.641 46.6562C247.339 45.6042 247.188 44.4635 247.188 43.2344ZM250.953 42.9062V43.2344C250.953 44.0052 251.021 44.724 251.156 45.3906C251.302 46.0573 251.526 46.6458 251.828 47.1562C252.13 47.6562 252.521 48.0521 253 48.3438C253.49 48.625 254.073 48.7656 254.75 48.7656C255.604 48.7656 256.307 48.5781 256.859 48.2031C257.411 47.8281 257.844 47.3229 258.156 46.6875C258.479 46.0417 258.698 45.3229 258.812 44.5312V41.7031C258.75 41.0885 258.62 40.5156 258.422 39.9844C258.234 39.4531 257.979 38.9896 257.656 38.5938C257.333 38.1875 256.932 37.875 256.453 37.6562C255.984 37.4271 255.427 37.3125 254.781 37.3125C254.094 37.3125 253.51 37.4583 253.031 37.75C252.552 38.0417 252.156 38.4427 251.844 38.9531C251.542 39.4635 251.318 40.0573 251.172 40.7344C251.026 41.4115 250.953 42.1354 250.953 42.9062ZM276.734 34.5938H280.156V51.0312C280.156 52.5521 279.833 53.8438 279.188 54.9062C278.542 55.9688 277.641 56.776 276.484 57.3281C275.328 57.8906 273.99 58.1719 272.469 58.1719C271.823 58.1719 271.104 58.0781 270.312 57.8906C269.531 57.7031 268.771 57.401 268.031 56.9844C267.302 56.5781 266.693 56.0417 266.203 55.375L267.969 53.1562C268.573 53.875 269.24 54.401 269.969 54.7344C270.698 55.0677 271.464 55.2344 272.266 55.2344C273.13 55.2344 273.865 55.0729 274.469 54.75C275.083 54.4375 275.557 53.974 275.891 53.3594C276.224 52.7448 276.391 51.9948 276.391 51.1094V38.4219L276.734 34.5938ZM265.25 43.2344V42.9062C265.25 41.625 265.406 40.4583 265.719 39.4062C266.031 38.3438 266.479 37.4323 267.062 36.6719C267.646 35.901 268.354 35.3125 269.188 34.9062C270.021 34.4896 270.964 34.2812 272.016 34.2812C273.109 34.2812 274.042 34.4792 274.812 34.875C275.594 35.2708 276.245 35.8385 276.766 36.5781C277.286 37.3073 277.693 38.1823 277.984 39.2031C278.286 40.2135 278.51 41.3385 278.656 42.5781V43.625C278.521 44.8333 278.292 45.9375 277.969 46.9375C277.646 47.9375 277.219 48.8021 276.688 49.5312C276.156 50.2604 275.5 50.8229 274.719 51.2188C273.948 51.6146 273.036 51.8125 271.984 51.8125C270.953 51.8125 270.021 51.599 269.188 51.1719C268.365 50.7448 267.656 50.1458 267.062 49.375C266.479 48.6042 266.031 47.6979 265.719 46.6562C265.406 45.6042 265.25 44.4635 265.25 43.2344ZM269.016 42.9062V43.2344C269.016 44.0052 269.089 44.724 269.234 45.3906C269.391 46.0573 269.625 46.6458 269.938 47.1562C270.26 47.6562 270.667 48.0521 271.156 48.3438C271.656 48.625 272.245 48.7656 272.922 48.7656C273.807 48.7656 274.531 48.5781 275.094 48.2031C275.667 47.8281 276.104 47.3229 276.406 46.6875C276.719 46.0417 276.938 45.3229 277.062 44.5312V41.7031C277 41.0885 276.87 40.5156 276.672 39.9844C276.484 39.4531 276.229 38.9896 275.906 38.5938C275.583 38.1875 275.177 37.875 274.688 37.6562C274.198 37.4271 273.62 37.3125 272.953 37.3125C272.276 37.3125 271.688 37.4583 271.188 37.75C270.688 38.0417 270.276 38.4427 269.953 38.9531C269.641 39.4635 269.406 40.0573 269.25 40.7344C269.094 41.4115 269.016 42.1354 269.016 42.9062ZM291.516 51.8125C290.266 51.8125 289.135 51.6094 288.125 51.2031C287.125 50.7865 286.271 50.2083 285.562 49.4688C284.865 48.7292 284.328 47.8594 283.953 46.8594C283.578 45.8594 283.391 44.7812 283.391 43.625V43C283.391 41.6771 283.583 40.4792 283.969 39.4062C284.354 38.3333 284.891 37.4167 285.578 36.6562C286.266 35.8854 287.078 35.2969 288.016 34.8906C288.953 34.4844 289.969 34.2812 291.062 34.2812C292.271 34.2812 293.328 34.4844 294.234 34.8906C295.141 35.2969 295.891 35.8698 296.484 36.6094C297.089 37.3385 297.536 38.2083 297.828 39.2188C298.13 40.2292 298.281 41.3438 298.281 42.5625V44.1719H285.219V41.4688H294.562V41.1719C294.542 40.4948 294.406 39.8594 294.156 39.2656C293.917 38.6719 293.547 38.1927 293.047 37.8281C292.547 37.4635 291.88 37.2812 291.047 37.2812C290.422 37.2812 289.865 37.4167 289.375 37.6875C288.896 37.9479 288.495 38.3281 288.172 38.8281C287.849 39.3281 287.599 39.9323 287.422 40.6406C287.255 41.3385 287.172 42.125 287.172 43V43.625C287.172 44.3646 287.271 45.0521 287.469 45.6875C287.677 46.3125 287.979 46.8594 288.375 47.3281C288.771 47.7969 289.25 48.1667 289.812 48.4375C290.375 48.6979 291.016 48.8281 291.734 48.8281C292.641 48.8281 293.448 48.6458 294.156 48.2812C294.865 47.9167 295.479 47.401 296 46.7344L297.984 48.6562C297.62 49.1875 297.146 49.6979 296.562 50.1875C295.979 50.6667 295.266 51.0573 294.422 51.3594C293.589 51.6615 292.62 51.8125 291.516 51.8125Z" fill="black"/>
                <defs>
                <filter id="filter0_d_1_21" x="0" y="-7" width="95" height="95" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset/>
                <feGaussianBlur stdDeviation="10"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0.853424 0 0 0 0 0.867379 0 0 0 0 0.951115 0 0 0 0.5 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_21"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_21" result="shape"/>
                </filter>
                </defs>
            </svg>

          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#" className={`${navStyles.navLink} ${navStyles.active}`}>
            Home
          </a>
          <a href="#" className={navStyles.navLink}>
            How It Works
          </a>
          <a href="#" className={navStyles.navLink}>
            Compliances Domains
          </a>
          <a href="#" className={navStyles.navLink}>
            Advantages
          </a>
          <a href="#" className={navStyles.navLink}>
            Compliance Scale
          </a>
        </div>

        {/* Button */}
        <button className={`${navStyles.getStartedBtn}`}>
          Get Started
        </button>
      </div>
    </nav>
  );
};

const Header = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${headerStyles.headerBg}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary-dark/75" />
      </div>

      {/* Content */}
      <div className={`${navStyles.ContentContainer} px-6 relative z-10`}>
        <div className="max-w-4xl">
          {/* Overline */}
          <div className="flex items-center gap-3 mb-6">
            <div className="">
                <svg width="20" height="2" viewBox="0 0 20 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="1" y1="-1" x2="19" y2="-1" transform="matrix(-1 0 0 1 20 2)" stroke="url(#paint0_linear_1_10)" stroke-width="2" stroke-linecap="round"/>
                    <defs>
                    <linearGradient id="paint0_linear_1_10" x1="0" y1="0.5" x2="20" y2="0.5" gradientUnits="userSpaceOnUse">
                    <stop stop-color="white"/>
                    <stop offset="1" stop-color="white" stop-opacity="0.4"/>
                    </linearGradient>
                    </defs>
                </svg>
            </div>
            <span className={`${navStyles.MainHeading}`}>
              Worknowledge Compliances
            </span>
            <div className="">
                <svg width="20" height="2" viewBox="0 0 20 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="1" y1="1" x2="19" y2="1" stroke="url(#paint0_linear_1_12)" stroke-width="2" stroke-linecap="round"/>
                    <defs>
                    <linearGradient id="paint0_linear_1_12" x1="0" y1="2.5" x2="20" y2="2.5" gradientUnits="userSpaceOnUse">
                    <stop stop-color="white"/>
                    <stop offset="1" stop-color="white" stop-opacity="0.4"/>
                    </linearGradient>
                    </defs>
                </svg>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className={`${navStyles.mainText}`}>
            Compliance isn't about perfection. it's about knowing exactly where you stand.
          </h1>

          {/* Description */}
          <p className={`${navStyles.workKnowledgeText}`}>
            Worknowledge enables compliance consulting firms to offer their clients a secure, 
            local-first compliance platform that automates audits, streamlines policy reviews, 
            and delivers faster, more reliable results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              variant="hero" 
              size="lg"
              className={`${navStyles.downloadWindowsBtn}`}
            >
              Download for Windows
            </button>
            <button 
              variant="hero-outline" 
              size="lg"
              className={`${navStyles.howitWorksBtn}`}
            >
              See, How It Works
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustedBy = () => {
  return (
    <section className="w-full py-20 bg-white text-center">
      {/* Small subtitle */}
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="block w-6 h-[1.5px] bg-gray-500"></span>
        <span className="text-gray-700 text-sm font-medium">Trusted By</span>
        <span className="block w-6 h-[1.5px] bg-gray-500"></span>
      </div>

      {/* Main heading */}
      <h2 className="text-3xl font-bold text-gray-900 mb-12">
        Trusted by Leaders
      </h2>

      {/* Company names */}
      <div className="flex flex-wrap justify-center items-center gap-12 text-gray-500 font-semibold tracking-wide text-lg">
        <p className="hover:text-gray-700 transition-colors">Top Consulting Firm</p>
        <p className="hover:text-gray-700 transition-colors">Healthcare Partner</p>
        <p className="hover:text-gray-700 transition-colors">Financial Advisory Group</p>
        <p className="hover:text-gray-700 transition-colors">Energy Compliance Team</p>
        <p className="hover:text-gray-700 transition-colors">Regulated Enterprises</p>
      </div>
    </section>
  );
};

const steps = [
  {
    number: "01",
    title: "Deploy for Clients",
    description:
      "Provide each client with their own secure, local-first installation of Workknowledge. All policy data stays on the client’s device, nothing ever leaves their environment.",
  },
  {
    number: "02",
    title: "Clients Scan and Assess",
    description:
      "Your clients use Workknowledge to analyze their policies against preloaded federal and industry regulations. The system identifies gaps, outdated clauses, and generates citations automatically.",
  },
  {
    number: "03",
    title: "Generate Proof and Reports",
    description:
      "Workknowledge creates audit-ready reports, redlines, and sign-off logs branded with your firm’s identity — helping clients stay compliant while strengthening your advisory relationship.",
  },
];

const HowItWorks = () => {
  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Small subtitle */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="block w-6 h-[1.5px] bg-gray-500"></span>
          <span className="text-gray-700 text-sm font-medium">3 Steps</span>
          <span className="block w-6 h-[1.5px] bg-gray-500"></span>
        </div>

        {/* Main title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10">
          How Consulting Firms Deliver Workknowledge
        </h2>

        {/* Image */}
        <div className="flex justify-center mb-14">
          <img
            src={howItWorks} 
            alt="How Consulting Firms Deliver Workknowledge"
            className="rounded-2xl shadow-md w-full max-w-5xl object-cover"
          />
        </div>

        {/* Steps Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center md:items-start">
              <span className="text-3xl font-bold text-blue-900 mb-2">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed max-w-xs mx-auto md:mx-0">
                {step.description}
              </p>
              <a
                href="#"
                className="text-blue-900 font-medium hover:text-blue-700 transition-colors flex items-center gap-1"
              >
                Learn more{" "}
                <span className="text-lg" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};



function LandingPage() {
    return (
        <>
            <Navbar />
            <Header />
            <TrustedBy />
            <HowItWorks />
        </>
    )
}

export default LandingPage;