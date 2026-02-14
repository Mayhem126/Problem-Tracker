const imgURL = chrome.runtime.getURL("assets/bookmark.png")
const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY"

const observer = new MutationObserver(() => {
  addBookmarkButton()
})

observer.observe(document.body, { childList: true, subtree: true })

addBookmarkButton()

function onProblemsPage() {
  return window.location.pathname.startsWith("/problems/")
}

function addBookmarkButton() {
  if (!onProblemsPage() || document.getElementById("add-bookmark-button"))
    return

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

  parent.parentNode.appendChild(bookmarkButton)
  bookmarkButton.addEventListener("click", addNewBookmarkHandler)
}

async function addNewBookmarkHandler() {
  const currentBookmarks = await getCurrentBookmarks()

  const azProblemUrl = window.location.href
  const uniqueId = extractUniqueId(azProblemUrl)
  const problemName = document.getElementsByClassName(
    "coding_problem_info_heading__G9ueL"
  )[0].innerText

  if (currentBookmarks.some((bookmark) => bookmark.id === uniqueId)) return

  const bookmarkObj = {
    id: uniqueId,
    name: problemName,
    url: azProblemUrl,
  }

  const updatedBookmarks = [...currentBookmarks, bookmarkObj]

  chrome.storage.sync.set({ [AZ_PROBLEM_KEY]: updatedBookmarks }, () => {
    console.log(updatedBookmarks)
  })
}

function extractUniqueId(url) {
  const start = url.indexOf("problems/") + "problems/".length
  const end = url.indexOf("?", start)
  return end === -1 ? url.substring(start) : url.substring(start, end)
}

function getCurrentBookmarks() {
  return new Promise((resolve, reject) => {
    chrome.storage.sync.get([AZ_PROBLEM_KEY], (results) => {
      resolve(results[AZ_PROBLEM_KEY] || [])
    })
  })
}
