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



# variable "aws_region" {
#   description = "AWS region"
#   type        = string
#   default     = "eu-west-1"
# }

# variable "environment" {
#   description = "Environment name"
#   type        = string
#   default     = "dev"
# }

# variable "project_name" {
#   description = "Project name"
#   type        = string
#   default     = "Etherstaff"
# }

# variable "availability_zones" {
#   description = "Availability zones"
#   type        = list(string)
#   default     = ["eu-west-1a", "eu-west-1b", "eu-west-1c"]
# }

# variable "db_username" {
#   description = "Database username"
#   type        = string
#   default     = "Etherstaff"
# }

# variable "frontend_port" {
#   description = "Frontend application port"
#   type        = number
#   default     = 3000
# }

# variable "backend_port" {
#   description = "Backend application port"
#   type        = number
#   default     = 3001
# }

# variable "s3-backup" {
#   description = "S3 backup name"
#   type        = string
#   default = "etherstaff"
# }