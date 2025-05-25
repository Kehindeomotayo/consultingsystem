variable "aws_region" {
  description = "AWS region"
  type        = string
}

variable "environment" {
  description = "Environment name"
  type        = string
}

variable "project_name" {
  description = "Project name"
  type        = string
}

variable "availability_zones" {
  description = "Availability zones"
  type        = list(string)
}

variable "db_username" {
  description = "Database username"
  type        = string
}

variable "frontend_port" {
  description = "Frontend application port"
  type        = number
}

variable "backend_port" {
  description = "Backend application port"
  type        = number
}

variable "s3-backup" {
  type        = string
  description = "s3 backup"
}