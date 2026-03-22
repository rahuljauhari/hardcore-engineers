@echo off
cd /d E:\Business\hardcoreengineers
git add .
git commit -m "Update website"
git push
echo.
echo Done! Netlify will deploy in ~30 seconds.
echo Visit: https://leafy-elf-def674.netlify.app
pause
