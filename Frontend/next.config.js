// Tell Turbopack which folder is the actual Next app root during development
// This silences the multiple-lockfile warning and ensures the dev server
// serves the `frontend/` folder.
module.exports = {
  turbopack: {
    root: "./frontend"
  }
};
