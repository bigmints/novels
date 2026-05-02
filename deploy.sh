#!/bin/bash
set -e
# Set the base deployment directory
DEPLOY_DIR="dist_all"
mkdir -p $DEPLOY_DIR

echo "🚀 Starting build process for all novel sites..."

# 1. Build the Root Site
echo "📦 Building Root Portal..."
cd root-site
npm install && npm run build
cp -r dist/* ../$DEPLOY_DIR/
cd ..

# 2. Build Subsites
# We use a loop to find all subdirectories in the 'novels' folder
# except root-site and dist_all
for dir in $(ls -d */ | grep -v "root-site" | grep -v "dist_all"); do
    # Clean trailing slash
    dir=${dir%/}

    if [ -f "$dir/package.json" ]; then
        echo "📦 Building Subsite: $dir..."
        cd $dir
        npm install && npm run build

        # Create the sub-folder in the main deploy directory
        mkdir -p ../$DEPLOY_DIR/$dir
        cp -r dist/* ../$DEPLOY_DIR/$dir/

        cd ..
    else
        echo "⏭️ Skipping $dir (no package.json found)"
    fi
done

echo "✅ All sites built successfully in $DEPLOY_DIR/"
echo "Next step: Push the $DEPLOY_DIR folder to your gh-pages branch."
