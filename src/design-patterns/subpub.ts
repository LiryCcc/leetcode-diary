class SubPub<Message> {
  msg: Record<string, Message>;

  constructor() {
    this.msg = {};
  }
}

export default SubPub;
