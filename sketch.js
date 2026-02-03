function setup() {
  createCanvas(800, 400);
  background(200,10,700);
}

function draw() {
  if(mouseIsPressed){
  noStroke();
  fill(mouseX,random(100,255),random(100,255))
    
}


  strokeWeight(0.5);
    if(mouseIsPressed) {
  noStroke();
  line(mouseX,random(100,255),random(100,255));

  // Top line.
  textSize(20);
  textAlign(RIGHT);
  text('Holy hell', mouseY,mouseX);


  // Bottom line.
  textAlign(LEFT);
  text('I hate this', mouseX,mouseY);
}
}