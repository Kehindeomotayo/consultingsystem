resource "aws_db_subnet_group" "etherstaff-rds" {
  name       = "${var.project_name}-${var.environment}-db-subnet-group"
  subnet_ids = aws_subnet.private[*].id

  tags = {
    Name = "${var.project_name}-${var.environment}-db-subnet-group"
  }
}

resource "aws_db_parameter_group" "etherstaff-rds" {
  family = "postgres17"
  name   = "${var.project_name}-${var.environment}-db-params"

  parameter {
    name  = "rds.force_ssl"
    value = "0"
  }

  tags = {
    Name = "${var.project_name}-${var.environment}-db-params"
  }
}

data "aws_secretsmanager_secret_version" "etherstaff_db_password" {
  secret_id = aws_db_instance.etherstaff-rds.master_user_secret[0].secret_arn
}

resource "aws_db_instance" "etherstaff-rds" {
  identifier = "${var.project_name}-${var.environment}-postgres"

  engine         = "postgres"
  engine_version = "17.2"
  instance_class = "db.t4g.micro"

  allocated_storage     = 20
  max_allocated_storage = 100
  storage_type          = "gp2"
  storage_encrypted     = true

  db_name  = "${var.project_name}${var.environment}"
  username = var.db_username

  manage_master_user_password   = true
  master_user_secret_kms_key_id = aws_kms_key.db_secret_key.arn

  db_subnet_group_name   = aws_db_subnet_group.etherstaff-rds.name
  vpc_security_group_ids = [aws_security_group.rds.id]
  publicly_accessible    = false
  port                   = 5432

  backup_retention_period = 7
  backup_window           = "03:00-04:00"
  maintenance_window      = "sun:04:00-sun:05:00"

  monitoring_interval                   = 60
  monitoring_role_arn                   = aws_iam_role.rds_enhanced_monitoring.arn
  performance_insights_enabled          = true
  performance_insights_retention_period = 7

  parameter_group_name = aws_db_parameter_group.etherstaff-rds.name

  skip_final_snapshot = true
  deletion_protection = false

  tags = {
    Name = "${var.project_name}-${var.environment}-postgres"
  }
}

resource "aws_kms_key" "db_secret_key" {
  description             = "KMS key for ${var.project_name} ${var.environment} database secrets"
  deletion_window_in_days = 7

  tags = {
    Name = "${var.project_name}-${var.environment}-db-secret-key"
  }
}

resource "aws_kms_alias" "db_secret_key_alias" {
  name          = "alias/${var.project_name}-${var.environment}-db-secret"
  target_key_id = aws_kms_key.db_secret_key.key_id
}

resource "aws_iam_role" "rds_enhanced_monitoring" {
  name = "${var.project_name}-${var.environment}-rds-monitoring-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "monitoring.rds.amazonaws.com"
        }
      }
    ]
  })

  tags = {
    Name = "${var.project_name}-${var.environment}-rds-monitoring-role"
  }
}

resource "aws_iam_role_policy_attachment" "rds_enhanced_monitoring" {
  role       = aws_iam_role.rds_enhanced_monitoring.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonRDSEnhancedMonitoringRole"
}