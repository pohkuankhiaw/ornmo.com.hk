
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* 
      Dark Teal Background: ~ #1a4d4d -> 180 49% 20%
      Card/Surface: Slightly darker/lighter teal -> 180 50% 15%
      Gold/Tan Accent: ~ #d4a574 -> 31 53% 64%
      Sage Muted: ~ #9ca89c -> 120 7% 64%
    */
    --background: 180 49% 15%;
    --foreground: 0 0% 100%;
    
    --card: 180 50% 12%;
    --card-foreground: 0 0% 100%;
    
    --popover: 180 50% 12%;
    --popover-foreground: 0 0% 100%;
    
    --primary: 31 53% 64%;
    --primary-foreground: 180 49% 10%;
    
    --secondary: 180 30% 25%;
    --secondary-foreground: 0 0% 100%;
    
    --muted: 180 50% 12%;
    --muted-foreground: 120 7% 64%;
    
    --accent: 31 53% 64%;
    --accent-foreground: 180 49% 10%;
    
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    
    --border: 0 0% 100%; /* Used with opacity */
    --input: 180 50% 12%;
    --ring: 31 53% 64%;
    
    --radius: 1rem;
  }

  .dark {
    --background: 180 49% 15%;
    --foreground: 0 0% 100%;
    --card: 180 50% 12%;
    --card-foreground: 0 0% 100%;
    --popover: 180 50% 12%;
    --popover-foreground: 0 0% 100%;
    --primary: 31 53% 64%;
    --primary-foreground: 180 49% 10%;
    --secondary: 180 30% 25%;
    --secondary-foreground: 0 0% 100%;
    --muted: 180 50% 12%;
    --muted-foreground: 120 7% 64%;
    --accent: 31 53% 64%;
    --accent-foreground: 180 49% 10%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 100%;
    --input: 180 50% 12%;
    --ring: 31 53% 64%;
  }
}

@layer base {
  * {
    @apply border-white/5;
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground;
    font-family: 'Outfit', sans-serif;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply text-balance;
    letter-spacing: -0.02em;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  @apply bg-background;
}
::-webkit-scrollbar-thumb {
  @apply bg-card rounded-full border-2 border-background;
}
::-webkit-scrollbar-thumb:hover {
  @apply bg-primary;
}

/* Utilities for Stepper */
@layer utilities {
  .step-connector {
    @apply absolute top-12 left-[50%] w-full h-[2px] bg-white/10 hidden md:block -z-10;
  }
}
