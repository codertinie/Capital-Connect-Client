const { Component } = require('react');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,css}",
  "./node_modules/tw-elements/dist/js/**/*.js"],
  theme: {
    // colors: {
    //   'grent': '#39edb8"',
    // },
    screens: {
      xs: "480px",

      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "640px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },

    extend: {
      backgroundImage:{
        'msa-image':'url("./components/images/mombasa.jpeg")',
        'ksm-image':'url("./components/images/kisumu.jpeg")',
        'nrb-image':'url("./components/images/nairobi2.jpeg")',
        'thk-image':'url("./components/images/thika.jpeg")',
        'itm-image':'url("./components/images/it manager.jpeg)',
        'emp-image':'url("./components/images/employer.jpg")',
        'stp-image':'url("./components/images/steps.png")',
        'emb-image':'url("./components/images/embu2.jpeg")',
        'nks-image':'url("./components/images/nakuru2.jpeg")',
        'eld-image':'url("./components/images/eldoret2.jpeg")',
        'kmb-image':'url("./components/images/kiambu.jpg")',
        'csc-image':'url("./components/images/computersci.jpg")',
        'mth-image':'url("./components/images/maths2.jpg")',
        'sci-image':'url("./components/images/science.jpg")',
        'law-image':'url("./components/images/law.jpg")',
        'mrt-image':'url("./components/images/meru.jpg")',
        'bsa-image':'url("./components/images/busia.jpeg")',
        'nyr-image':'url("./components/images/nyeri.jpg")',
        'mln-image':'url("./components/images/malindi.jpeg")',
        'crs-image':'url("./components/images/courses2.jpeg")',
        'sp1-image':'url("./components/images/sectionPic1.jpeg")',
        'sp2-image':'url("./components/images/sectionPic2.jpeg")',
        'cl1-image':'url("./components/images/clouds1.avif")',
        'pl1-image':'url("./components/images/plane6.jpg")'


      },
      keyframes: {
        slide: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '-100vw 0' },
        },
        zoom: {
          '0%': { backgroundSize: '100%' },
          '100%': { backgroundSize: '120%' },
        }
      },
// navbar
//       fontFamily: {
//       // Add a custom font family for Font Awesome
//       'fontawesome': ['Font Awesome'],
//     },
    // Add a custom font face rule for Font Awesome

    fontFace: {
      'fontawesome': {
        'fontFamily': 'Font Awesome',
        'src': 'url(/fonts/font-awesome/fonts/fontawesome-webfont.woff) format("woff")',
        'fontStyle': 'normal',
        'fontWeight': 'normal',
        'fontDisplay': 'auto',
      }
    },

      animation: {
        'slide-slow': 'slide 72s linear infinite',
        'zoom-in': 'zoom 28s ease-in-out infinite alternate'
      }
    },
  },
  plugins: [
    require("tw-elements/dist/plugin")
  ],
};