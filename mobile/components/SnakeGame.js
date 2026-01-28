import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';

const GRID_SIZE = 20;
const CELL_SIZE = Math.floor(Dimensions.get('window').width / GRID_SIZE);
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_FOOD = { x: 15, y: 15 };
const GAME_SPEED = 150;

const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export default function SnakeGame({ onGameStart }) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [direction, setDirection] = useState(DIRECTIONS.RIGHT);
  const [nextDirection, setNextDirection] = useState(DIRECTIONS.RIGHT);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [error, setError] = useState(null);
  const gameLoopRef = useRef(null);

  useEffect(() => {
    if (gameStarted && !gameOver) {
      gameLoopRef.current = setInterval(() => {
        moveSnake();
      }, GAME_SPEED);
    } else {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameStarted, gameOver, snake, direction]);

  const generateFood = () => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    
    // Make sure food doesn't spawn on snake
    const onSnake = snake.some(segment => 
      segment.x === newFood.x && segment.y === newFood.y
    );
    
    if (onSnake) {
      return generateFood();
    }
    
    return newFood;
  };

  const moveSnake = () => {
    setDirection(nextDirection);
    
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + nextDirection.x,
        y: head.y + nextDirection.y,
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        handleGameOver();
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => 
        segment.x === newHead.x && segment.y === newHead.y
      )) {
        handleGameOver();
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => prev + 10);
        setFood(generateFood());
        // Don't remove tail (snake grows)
      } else {
        // Remove tail
        newSnake.pop();
      }

      return newSnake;
    });
  };

  const handleGameOver = () => {
    setGameOver(true);
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    Alert.alert(
      'Game Over!',
      `Your Score: ${score}\n\nTap to restart`,
      [
        {
          text: 'Restart',
          onPress: () => {
            resetGame();
          },
        },
      ]
    );
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setDirection(DIRECTIONS.RIGHT);
    setNextDirection(DIRECTIONS.RIGHT);
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
  };

  const changeDirection = (newDirection) => {
    // Prevent reversing into itself
    if (
      (newDirection.x === -direction.x && newDirection.x !== 0) ||
      (newDirection.y === -direction.y && newDirection.y !== 0)
    ) {
      return;
    }
    setNextDirection(newDirection);
  };

  const startGame = () => {
    if (onGameStart) {
      onGameStart();
    }
    setGameStarted(true);
  };

  const renderCell = (x, y, isSnake, isHead, isFood) => {
    let backgroundColor = '#1a1a1a';
    
    if (isFood) {
      backgroundColor = '#ff4444';
    } else if (isHead) {
      backgroundColor = '#4CAF50';
    } else if (isSnake) {
      backgroundColor = '#66BB6A';
    }

    return (
      <View
        key={`${x}-${y}`}
        style={[
          styles.cell,
          {
            left: x * CELL_SIZE,
            top: y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
            backgroundColor,
          },
        ]}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.gameArea}>
        {!gameStarted ? (
          <View style={styles.startScreen}>
            <Text style={styles.title}>🐍 SNAKE GAME</Text>
            <Text style={styles.subtitle}>Tap Start to begin!</Text>
            <TouchableOpacity style={styles.startButton} onPress={startGame}>
              <Text style={styles.startButtonText}>START GAME</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>Score: {score}</Text>
            </View>
            
            <View style={styles.grid}>
              {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
                const x = index % GRID_SIZE;
                const y = Math.floor(index / GRID_SIZE);
                const isSnake = snake.some(
                  segment => segment.x === x && segment.y === y
                );
                const isHead = snake[0].x === x && snake[0].y === y;
                const isFood = food.x === x && food.y === y;
                
                return renderCell(x, y, isSnake, isHead, isFood);
              })}
            </View>

            {gameOver && (
              <View style={styles.gameOverOverlay}>
                <Text style={styles.gameOverText}>GAME OVER</Text>
                <Text style={styles.finalScore}>Final Score: {score}</Text>
                <TouchableOpacity
                  style={styles.restartButton}
                  onPress={resetGame}
                >
                  <Text style={styles.restartButtonText}>RESTART</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.controls}>
              <View style={styles.controlRow}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => changeDirection(DIRECTIONS.UP)}
                >
                  <Text style={styles.controlButtonText}>▲</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.controlRow}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => changeDirection(DIRECTIONS.LEFT)}
                >
                  <Text style={styles.controlButtonText}>◄</Text>
                </TouchableOpacity>
                <View style={styles.controlButtonPlaceholder} />
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => changeDirection(DIRECTIONS.RIGHT)}
                >
                  <Text style={styles.controlButtonText}>►</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.controlRow}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => changeDirection(DIRECTIONS.DOWN)}
                >
                  <Text style={styles.controlButtonText}>▼</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameArea: {
    width: GRID_SIZE * CELL_SIZE,
    height: GRID_SIZE * CELL_SIZE + 150,
  },
  startScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 30,
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 10,
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scoreContainer: {
    padding: 10,
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  grid: {
    width: GRID_SIZE * CELL_SIZE,
    height: GRID_SIZE * CELL_SIZE,
    backgroundColor: '#1a1a1a',
    position: 'relative',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#333',
  },
  cell: {
    position: 'absolute',
    borderRadius: 2,
  },
  gameOverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameOverText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ff4444',
    marginBottom: 10,
  },
  finalScore: {
    fontSize: 20,
    color: '#ffffff',
    marginBottom: 20,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  restartButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  controls: {
    marginTop: 20,
    alignItems: 'center',
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 5,
  },
  controlButton: {
    backgroundColor: '#333',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  controlButtonText: {
    color: '#ffffff',
    fontSize: 24,
  },
  controlButtonPlaceholder: {
    width: 60,
    height: 60,
    marginHorizontal: 10,
  },
});

