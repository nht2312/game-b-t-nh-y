require(['api'], function (api) {
    // Initialize the game
    api.init({
        name: 'sdlrdfz',
        config: {
            retina: true,
            logo: {
                other: {
                    align: {
                        x: "right",
                        y: "top"
                    },
                    offset: {
                        x: 3,
                        y: 3
                    },
                    width: 100
                },
                smartphone: {
                    portrait: {
                        align: {
                            x: "right",
                            y: "top"
                        },
                        offset: {
                            x: 3,
                            y: 3
                        },
                        width: 60
                    },
                    landscape: {
                        align: {
                            x: "right",
                            y: "top"
                        },
                        offset: {
                            x: 3,
                            y: 3
                        },
                        width: 60
                    }
                },
                tablet: {
                    portrait: {
                        align: {
                            x: "right",
                            y: "top"
                        },
                        offset: {
                            x: 3,
                            y: 3
                        },
                        width: 80
                    },
                    landscape: {
                        align: {
                            x: "right",
                            y: "top"
                        },
                        offset: {
                            x: 3,
                            y: 3
                        },
                        width: 80
                    }
                }
            },
            splash: {
                background: {
                    color: "#3B2B1E"
                }
            }
        }
    });

    // Show splash screen
    api.showSplash(function () {
        // After splash, show logo
        api.showLogo();

        // Initialize game canvas
        var canvas = document.createElement('canvas');
        canvas.id = 'gameCanvas';
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        var canvasHolder = document.getElementById('canvasHolder');
        if (canvasHolder) {
            canvasHolder.appendChild(canvas);

            // Start game logic here
            startGame(canvas);
        }
    });
});

function startGame(canvas) {
    var ctx = canvas.getContext('2d');

    // Game variables
    var gameRunning = true;
    var score = 0;
    var player = {
        x: canvas.width / 2,
        y: canvas.height - 100,
        width: 50,
        height: 50,
        speed: 5
    };

    // Game loop
    function gameLoop() {
        if (!gameRunning) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw player
        ctx.fillStyle = '#fff';
        ctx.fillRect(player.x - player.width / 2, player.y - player.height / 2, player.width, player.height);

        // Draw score
        ctx.fillStyle = '#fff';
        ctx.font = '20px Arial';
        ctx.fillText('Score: ' + score, 10, 30);

        requestAnimationFrame(gameLoop);
    }

    // Start game loop
    gameLoop();

    // Handle keyboard input
    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft' && player.x > player.width / 2) {
            player.x -= player.speed;
        } else if (e.key === 'ArrowRight' && player.x < canvas.width - player.width / 2) {
            player.x += player.speed;
        }
    });

    // Handle touch input for mobile
    canvas.addEventListener('touchmove', function (e) {
        e.preventDefault();
        var touch = e.touches[0];
        var rect = canvas.getBoundingClientRect();
        player.x = touch.clientX - rect.left;
    });
}
