export const siteConfig = {
  companyUrl: "https://elsersy-dev.ahmedelsersy101.workers.dev/",
  brandHandle: "AhmedelsersyX10",
  email: "ahmedelsersy101@gmail.com",
  phoneRaw: "201023324677",
  phoneDisplay: "+20 102 332 4677",
  cvDriveUrl:
    "https://drive.google.com/file/d/1llPyGK9NUSlOj0RxXVOj508AY_PfEyHh/view?usp=drive_link",
  localCvPath: "AhmedelsersyCV.pdf",
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/AhmedelsersyX10",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/AhmedelsersyX10",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/AhmedelsersyX10",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/AhmedelsersyX10/",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/AhmedelsersyX10",
    },
    {
      id: "telegram",
      label: "Telegram",
      href: "https://t.me/AhmedelsersyX10",
    },
  ],
};

export function buildWhatsappUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.phoneRaw}?text=${encoded}`;
}

export function buildMailtoComposeUrl(subject, body) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
