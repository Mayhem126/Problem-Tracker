const imgURL = chrome.runtime.getURL("assets/bookmark.png")

window.addEventListener("load", addBookmarkButton)

function addBookmarkButton() {
  const parent = document.getElementsByClassName(
    "coding_problem_info_heading__G9ueL"
  )[0].parentNode
  const bookmarkButton = document.createElement("button")
  bookmarkButton.style.backgroundImage = `url(${imgURL})`
  bookmarkButton.style.backgroundSize = "cover"
  bookmarkButton.style.backgroundColor = "transparent"
  bookmarkButton.style.height = "30px"
  bookmarkButton.style.width = "30px"
  bookmarkButton.id = "add-bookmark-button"

  parent.appendChild(bookmarkButton)
}
