  tailwind.config = {
    theme: {
      extend: {
      
        colors: {
          green: '#436030',
          greenTone1: '#d2e2b2',
          greenTone2: '#86AD3E',
          blackTone: '#333333',
          lightYellow: '#fef6e8',
          yellowTone1: '#fbe8bb',
          yellowTone2: '#FFF6E7',
          greyTone: '#d9d9d9',
          redTone: '#d33e0d',
          lightGray: '#7F8C8D',
        },
        fontFamily: {
          Golos: "Golos",
          Inter: "Inter",
        },
        fontSize: {
          "6xl": [
            "60px",
            {
              lineHeight: "70px",
              fontWeight: "700",
            },
          ],
          "5xl": [
            "45px",
            {
              lineHeight: "55px",
              fontWeight: "700",
            },
          ],
          "4xl": [
            "40px",
            {
              fontWeight: "600",
            },
          ],
          "3xl": [
            "35px",
            {
              fontWeight: "600",
            },
          ],
          "large": [
            "30px",
            {
              fontWeight: "600",
            },
          ],
          "medium": [
            "26px",
          ],
          "small": [
            "22px",
            {
              fontWeight: "600",
            },
          ],
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
        },
        screens: {
          sm: '600px',
          md: '720px',
          lg: '1024px',
          xl: '1200px',
          '2xl': '1310px',
        },
      },
    }
  }