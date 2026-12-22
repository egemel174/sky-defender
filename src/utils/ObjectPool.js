SD.ObjectPool=class{constructor(create){this.create=create;this.free=[]}take(){return this.free.pop()||this.create()}release(item){this.free.push(item)}};
