export class ValidatorPatterns {
    static namePattern = '([a-zA-Z]+)'
    static lastnamePattern = '([a-zA-Z]+) ([a-zA-Z]+)'
    static emailPattern = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
    static notOnlySpacesPatterns = '^(?!\\s*$).+'
}