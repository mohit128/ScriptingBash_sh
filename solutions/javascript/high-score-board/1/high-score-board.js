/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Creates a new score board with an initial entry.
 *
 * @returns {Record<string, number>} new score board
 */
export function createScoreBoard() {
  let o={"The Best Ever":1000000};
  return o;
  throw new Error('Please implement the createScoreBoard function');
}

/**
 * Adds a player to a score board.
 *
 * @param {Record<string, number>} scoreBoard
 * @param {string} player
 * @param {number} score
 * @returns {Record<string, number>} updated score board
 */
export function addPlayer(scoreBoard, player, score) {
  let key=player;
   scoreBoard[key]=score
  return scoreBoard
  throw new Error('Please implement the addPlayer function');
}

/**
 * Removes a player from a score board.
 *
 * @param {Record<string, number>} scoreBoard
 * @param {string} player
 * @returns {Record<string, number>} updated score board
 */
export function removePlayer(scoreBoard, player) {
  delete scoreBoard[player];
  return scoreBoard;
  throw new Error('Please implement the removePlayer function');
}

/**
 * Increases a player's score by the given amount.
 *
 * @param {Record<string, number>} scoreBoard
 * @param {string} player
 * @param {number} points
 * @returns {Record<string, number>} updated score board
 */
export function updateScore(scoreBoard, player, points) {
  let v=scoreBoard[player];
  scoreBoard[player]=v+points;
  return scoreBoard;
  throw new Error('Please implement the updateScore function');
}

/**
 * Applies 100 bonus points to all players on the board.
 *
 * @param {Record<string, number>} scoreBoard
 * @returns {Record<string, number>} updated score board
 */
export function applyMondayBonus(scoreBoard) {
  for (let key in scoreBoard) {
    let v=scoreBoard[key];
  scoreBoard[key]=v+100;
  }
  return scoreBoard;
  throw new Error('Please implement the applyMondayBonus function');
}

/**
 * Normalizes a score with the provided normalization function.
 *
 * @param {Params} params the parameters for performing the normalization
 * @returns {number} normalized score
 */
// 
 
export function normalizeScore(params) {
  let i=1,v;
  
  
  for(let j in params){
  v=params[j];
    break;
  }
  return params.normalizeFunction(v)
  
  throw new Error('Please implement the normalizeScore function');
}
