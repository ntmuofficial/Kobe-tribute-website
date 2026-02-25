$ErrorActionPreference = "Stop"
$honorsDir = "public/honors"
if (!(Test-Path $honorsDir)) {
    New-Item -ItemType Directory -Path $honorsDir -Force
}

$images = @(
    @{ name = "h_champ.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Kobe_Bryant_2009.jpg/800px-Kobe_Bryant_2009.jpg" },
    @{ name = "h_mvp.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Kobe_Bryant_2008.jpg/800px-Kobe_Bryant_2008.jpg" },
    @{ name = "h_finals_mvp.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Kobe_Bryant_driving_2010.jpg/800px-Kobe_Bryant_driving_2010.jpg" },
    @{ name = "h_allstar.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Kobe_Bryant_All_Star_2016.jpg/800px-Kobe_Bryant_All_Star_2016.jpg" },
    @{ name = "h_olympic.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/4/4c/Kobe_Bryant_2012_Olympics.jpg" },
    @{ name = "h_oscar.jpg"; url = "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800" },
    @{ name = "h_retired.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/2/2f/LakersRetiredJerseys.jpg" },
    @{ name = "h_scoring.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Kobe_Bryant_driving.jpg/800px-Kobe_Bryant_driving.jpg" },
    @{ name = "h_halloffame.jpg"; url = "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Kobe_Bryant_driving_to_the_basket_2014.jpg/800px-Kobe_Bryant_driving_to_the_basket_2014.jpg" }
)

foreach ($img in $images) {
    Write-Host "Downloading $($img.name)..."
    try {
        Invoke-WebRequest -Uri $img.url -OutFile "$honorsDir/$($img.name)" -UserAgent "Mozilla/5.0"
    } catch {
        Write-Warning "Failed to download $($img.name): $($_.Exception.Message)"
    }
}
