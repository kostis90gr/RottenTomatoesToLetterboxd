# Rotten Tomatoes to Letterboxd

A Node.js script to export your movie reviews from **Rotten Tomatoes** into a CSV file that can be imported directly into **Letterboxd**.

## Motivation

I was frustrated with Rotten Tomatoes because I could no longer access all of my movie reviews. After clicking the **"Load More"** button a few times, the website started returning a `Something went wrong. Please try again.` error, preventing me from loading any additional reviews. This made it unnecessarily difficult to retrieve my complete review history.

So, I decided to write a script to solve this problem.

Instead of relying on the website's broken "Load More" functionality, the script uses a specially formatted GET request to retrieve all available movie reviews at once. The retrieved data is then processed and exported into a CSV file compatible with Letterboxd.

## Features

- Fetches your movie reviews from Rotten Tomatoes using a GET request.
- Tries to retrieve all available reviews in a single request instead of repeatedly clicking "Load More".
- Avoids the frontend pagination issue that causes the `Something went wrong. Please try again` errors that are triggered through rate limiting or the Anti-Bot Protection.
- Converts the retrieved reviews into the expected Letterboxd format.
- Generates a CSV file that can be imported directly into Letterboxd.

## Requirements

- [Node.js](https://nodejs.org/) installed on your system.
- A Rotten Tomatoes account with movie reviews.
- [Mozilla Firefox](https://www.firefox.com/) or [Google Chrome](https://www.google.com/chrome/) installed on your system.

## Installation

### 1. Install Node.js

Download and install the latest LTS version of [Node.js](https://nodejs.org/).

### 2. Download the project

There are two ways to get the project files:

**Option A: Clone the repository**

```bash
git clone https://github.com/kostis90gr/RottenTomatoesToLetterboxd.git
```

**Option B: Download directly from GitHub**

1. Open this repository on GitHub.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.

### 3. Navigate to the project directory

Open a terminal in the downloaded or cloned project folder:

```bash
cd RottenTomatoesToLetterboxd
```

No additional dependencies or installation steps are required. The script uses only built-in Node.js modules.


## Usage

### 1. Copy the GET request from Rotten Tomatoes

First, you need to retrieve the GET request used by Rotten Tomatoes to load your movie reviews.

1. Open [Rotten Tomatoes](https://www.rottentomatoes.com/), login and then navigate to your profile and movie reviews.
2. Open your browser's Developer Tools by pressing **Ctrl + Shift + I**.
3. Navigate to the **Network** tab.
4. Delete all shown requests by clicking on the trash can icon.
5. Click **"Load More"** to trigger a request for additional reviews.
6. Look for the relevant GET request that retrieves your movie reviews.
7. Right-click the request and select **Copy Value → Copy as fetch** (Firefox) or **Copy → Copy as fetch (Node.js)** (Google Chrome).
8. Save the copied request into a file named `input.txt` in the same directory as the script.

**Firefox:**

<img width="1918" height="865" alt="guidewindows" src="https://github.com/user-attachments/assets/1560c87d-efd5-47ca-b410-dea4d89bfbb4" />
<br/><br/>

**Chromium:**

<img width="1669" height="942" alt="Chrome DevTools Network Guide" src="https://github.com/user-attachments/assets/8f4d1b70-bfd5-426f-81c3-a762510dca29" />


### 2. Run the script

Delete the contents of `input.txt` and paste the fetch request in it. Save the file (Ctrl+S). 
Open your terminal (for Windows users right click the white space in the folder --> Open in Terminal) and type:

```bash
node main.js
```

The script will use the copied GET request to try to retrieve your movie reviews, process the response, and generate a CSV file.

### 3. Import your reviews into Letterboxd

After generating the CSV file:

1. Log in to [Letterboxd](https://letterboxd.com/).
2. Navigate to your account's [Import](https://letterboxd.com/import/) settings.
3. Click "Select a file" and upload the generated "ImportMe.csv" file that is in the same folder
5. Review the import results.

For more information, see the [Letterboxd Import & Export guide](https://letterboxd.com/about/importing-your-data/).

## Tips and Tricks
Rotten Tomatoes' Akamai Bot Protection can be easily triggered if you click the **"Load More"** button repeatedly (approximately 8 times, i.e., when attempting to load more than 180 reviews at once). Once triggered, rate-limiting restrictions are imposed. These restrictions may even be applied immediately after a single execution of the script.

Attempting to run the script while these restrictions are in effect may result in an **"Error 401 (Unauthorized)"** response or an incomplete list of reviews.

If this happens, the recommended course of action is to wait approximately **24 hours** for the restrictions to expire before running the script again.    

## Project Structure

```text
rotten-tomatoes-to-letterboxd/
│
├── main.js
│
├── libs/
│   ├── config.js
│   ├── io.js
│   └── corefunctions.js
│
├── package.json
├── input.txt
├── .gitignore
└── README.md
```

## Technologies Used
-Node.js

## Frequently Asked Questions (FAQ) and Known Issues
First of all, take a look at the [Tips and Tricks](#tips-and-tricks) .
<details><summary>1) I am missing some of my reviews! What should I do?</summary>
More than often RottenTomatoes returns an incomplete list of movie reviews, particularly if you have a large number of reviews. This is probably due to rate limiting restrictions/resource allocation. As there is no clear pattern as to which movies are not getting sent (not chronological), you can firstly import the current ImportMe.csv file in Letterboxd and then try the script again.</details>
<details><summary>2)After clicking "Load more" I get the `Something went wrong. Please try again`  error </summary>
If the "Tips and Tricks" session does not apply to you, then log out of RottenTomatoes. Delete the cookies in your browser and then log in again.
</details>
<details><summary>3) I get an "Unauthorized: Please log in again." error, although I am logged in</summary>
If the "Tips and Tricks" session does not apply to you, log out of RottenTomatoes. Delete the cookies in your browser and then log in again.
</details>

## Disclaimer

This is an unofficial, personal project and is not affiliated with, endorsed by, or associated with Rotten Tomatoes or Letterboxd.

The script relies on Rotten Tomatoes' internal request structure, which may change at any time and could affect its functionality.

**Security note:** The copied GET request may contain session cookies or authentication tokens. Never share your `input.txt` file or commit it to a public GitHub repository.

Please use this script responsibly and respect the respective platforms' terms of service.

## License

This project is open source. See the [LICENSE](LICENSE) file for details.
