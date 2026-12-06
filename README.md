# Browser Storage & Web Platform Features — Beginner Demo

This project is designed for a beginner to open in Visual Studio Code and demonstrate browser features to a class.

## 1. Files in this project

- `index.html` — the web page and all demo controls.
- `style.css` — the page design.
- `script.js` — the JavaScript that makes the buttons work.
- `sample.json` — a small JSON file used by the Fetch API example.

## 2. Open and run it in VS Code

1. Download and extract `Browser_JS_Beginner_Demo.zip`.
2. Open Visual Studio Code.
3. Select **File → Open Folder** and choose the extracted `browser_js_demo` folder.
4. Open the VS Code terminal: **Terminal → New Terminal**.
5. Run this command in the terminal:

   ```bash
   python3 -m http.server 5500
   ```

6. Open Firefox or Chrome and visit:

   `http://localhost:5500`

7. Keep the terminal running while you use the website. To stop the server, return to the terminal and press **Ctrl + C**.

If Python is not installed, use VS Code's Live Server extension: install it, right-click `index.html`, and choose **Open with Live Server**.

## 3. Demonstration order for your presentation

| Topic | What to click or show |
|---|---|
| 1. What is browser storage? | Read the introduction and explain that data is saved in the browser. |
| 2. Cookies | Set cookie → Read cookie → Delete cookie. |
| 3. Local Storage | Save → Read → refresh the page → Read again → Remove. |
| 4. Session Storage | Save → refresh → Read. Then compare with a new tab and a closed tab. |
| 5. Storing and retrieving | Enter a name and course → Save profile → refresh → Load profile. |
| 6. JSON | Create and save JSON → Read JSON and rebuild the object. |
| 7. Local vs Session | Explain the comparison table and demonstrate refresh/tab closing. |
| 8. Browser History | Add two or three steps → Back → Forward. |
| 9. Location object | Read URL information → Change URL hash. |
| 10. Navigator object | Show language, online status, cookies and available features. |
| 11. Geolocation API | Click Get my location and choose Allow or Block. |
| 12. Clipboard API | Click Copy text, then paste into a text editor. |
| 13. Web APIs | Change DOM text, start/stop timer, load sample.json. |
| 14. Client-side persistence | Add a task → refresh → show that the task remains. |

## 4. Important notes

- Use `http://localhost:5500`, not a direct `file://` address. This allows browser features that require a secure context on localhost, such as Geolocation and Clipboard, to work in supported browsers.
- The browser may ask permission for Geolocation or Clipboard. The student/user decides whether to allow it.
- Geolocation may fail on a desktop computer without location support. That is okay; explain the permission and error message.
- Local Storage and Session Storage save strings. Use `JSON.stringify()` and `JSON.parse()` when saving and restoring objects.
- Session Storage is normally removed when its tab's page session ends. Refreshing the same tab does not normally remove it.
- The History API controls the current tab's session history. It cannot show the user's complete browsing history.
- `navigator.onLine` is only an indication of network status; it does not prove that the internet is working.
- Do not store passwords, secret keys, or sensitive personal data in Local Storage or Session Storage.
- The **Clear all demo data** button clears all Local Storage for this demo website, including the saved profile and task list.

## 5. If something does not work

- **Page does not open:** Check that the server is running in the VS Code terminal and visit `http://localhost:5500`.
- **Fetch example fails:** Keep `sample.json` in the same folder as `index.html` and use the local server.
- **Location does not work:** Check browser site permissions and make sure you are using localhost. A desktop may not have a location source.
- **Clipboard does not work:** Use localhost, click the button directly, and check browser permissions.
- **Cookie is not visible:** Confirm you opened the page through localhost and click Set cookie first.

Have fun teaching JavaScript!
