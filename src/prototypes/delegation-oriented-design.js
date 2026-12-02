console.log("Delegation Design Pattern");

var AuthController = {
  authenticate() {
    server.authenticate(
      [this.username, this.password],
      this.handleResponse.bind(this)
    );
  },
  handleResponse(resp) {
    if (!resp.ok) this.displayError(resp.ms);
  }
};

var LoginFormController = Object.assign(Object.create(AuthController), {
  onSubmit() {
    this.username = this.$username.val();
    this.password = this.$password.val();
    this.authenticate();
  },
  displayError(msg) {
    alert(msg);
  }
});


// Delegation
// peer-to-peer relationships
// object cooperates through prototype linkages
// shared context via this keyword