# Installing and removing scripts

These procedures apply to future scripts. No installation is needed for the current repository.

## Locate the current user's Scripts folder

1. Open the intended version of InDesign and choose **Window → Utilities → Scripts**.
2. Right-click **User** in the panel. Choose **Reveal in Finder** on macOS or **Reveal in Explorer** on Windows.
3. Locate the revealed **Scripts Panel** folder. Its parent is the user **Scripts** folder. Repeat for each InDesign version you use.

Read the companion guide first. Back up any existing version outside both active folders. Copy only the specified script and required support files. Keep the repository separate from InDesign's active folders.

## Manual scripts

Copy the script into **Scripts Panel**. In InDesign, expand **User** and double-click the script to run it on a disposable test document. Check the result against its guide.

To remove it, move the installed script out of **Scripts Panel**. Remove support files only if no other tool uses them.

## Startup scripts

Confirm the script's runtime and InDesign version support startup execution. Save work and quit InDesign. Inside the user **Scripts** folder, locate or create **Startup Scripts** alongside **Scripts Panel**. Copy in one approved revision.

Launch InDesign and verify the documented trigger using fictional data. Restart and check that each event produces only one response.

To disable automation, quit InDesign, move the script out of **Startup Scripts**, and relaunch. If startup fails, remove the file through Finder or Explorer before trying again. Restore a backed-up revision only after removing the replacement.

Complete the [testing checklist](testing.md) before production use.
