import { browser } from "$app/environment";
import { writable } from "svelte/store";

const initial = browser
  ? JSON.parse(localStorage.getItem("users") || "[]")
  : [];

export const users = writable(initial);

if (browser) {
  users.subscribe((val) => {
    localStorage.setItem("users", JSON.stringify(val));
  });
}
