export const getTheme = () => {
  return localStorage.getItem("theme") === "dark";
};

export const setDarkMode = (enabled: boolean) => {
  if (enabled) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};
