async updateUser(id, updatedFields) { no usages
    const { error} UserDataValidator.validateUpdateUser(updatedFields);
    if ( error) {
        throw new Error(validator.joiValidationErrorToString(error));
    }

    return await this.userRepository.updateUser(id, updatedFields);
}

// Add to TODO comments in code for more granular tracking

//TODO: Handle potential errors from userRepository.updateUser (e.g., database connection issues, user not found)

//TODO: Add logging for update operations (e.g., success, failure)

//TODO: Consider adding audit trail (e.g., track who updated the user, timestamp)

//TODO: Check if user exists before updating (optional, depends on repository implementation)

//TODO: Add tests for validation and update scenarios
