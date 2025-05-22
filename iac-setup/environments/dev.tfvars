# Development environment configuration
aws_region         = "us-west-2"
environment        = "dev"
project_name       = "myapp"
availability_zones = ["us-west-2a", "us-west-2b"]

# Database configuration
db_username = "dbadmin"
db_password = "dev-password-123!"

# EC2 configuration
ec2_instance_type = "t3.micro"
ec2_key_name     = "myapp-dev-key"

# Application ports
frontend_port = 3000
backend_port  = 8000