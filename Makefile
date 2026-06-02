
init:
	@echo "Initializing project..."
	@git pull origin main
	@echo "Pulling latest changes from main branch..."
	@echo "Installing dependencies..."
	@npm install
	@npm audit fix
	@echo "Project initialized successfully."

push:
	@echo "Pushing changes to remote repository..."
	@git add .
	@echo "Committing changes..."
	@git commit -m "$(m)"
	@echo "Pushing to main branch..."
	@git push origin main
	@echo "Changes pushed successfully."