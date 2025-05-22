# CloudWatch Log Group for Frontend ECS Tasks
resource "aws_cloudwatch_log_group" "frontend" {
  name              = "/ecs/${var.project_name}-${var.environment}-frontend"
  retention_in_days = 7

  tags = {
    Name        = "${var.project_name}-${var.environment}-frontend-logs"
    Environment = var.environment
    Service     = "frontend"
  }
}

# CloudWatch Log Group for Backend ECS Tasks
resource "aws_cloudwatch_log_group" "backend" {
  name              = "/ecs/${var.project_name}-${var.environment}-backend"
  retention_in_days = 7

  tags = {
    Name        = "${var.project_name}-${var.environment}-backend-logs"
    Environment = var.environment
    Service     = "backend"
  }
}

# CloudWatch Log Group for ECS Cluster
resource "aws_cloudwatch_log_group" "ecs_cluster" {
  name              = "/aws/ecs/${var.project_name}-${var.environment}-cluster"
  retention_in_days = 14

  tags = {
    Name        = "${var.project_name}-${var.environment}-cluster-logs"
    Environment = var.environment
  }
}