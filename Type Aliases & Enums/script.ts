// Q1
type Userid = string | number;

// Q2
type status = "active" | "inactive" | "pending";

// Q3
enum Role {
    Admin,
    user,
    guest
}

// Q4
function access(e: Role): void {
    switch (e) {
        case Role.Admin:
            console.log("Full access")
            break;
        case Role.user:
            console.log("Edit or View")
            break;
        case Role.guest:
            console.log("Only view")
            break;
        default:
            console.log("Invalid access")
            break;
    }
}
access(Role.user)
access(Role.Admin)
access(Role.guest)