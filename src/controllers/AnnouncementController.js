// src/controllers/AnnouncementController.js

export class AnnouncementController {
  constructor(service) { this.service = service; }

  async handle(req, res) {
    try {
      const result = await this.service.execute(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action1(req, res) {
    try {
      const result = await this.service.execute1(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action2(req, res) {
    try {
      const result = await this.service.execute2(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action3(req, res) {
    try {
      const result = await this.service.execute3(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action4(req, res) {
    try {
      const result = await this.service.execute4(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action5(req, res) {
    try {
      const result = await this.service.execute5(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action6(req, res) {
    try {
      const result = await this.service.execute6(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action7(req, res) {
    try {
      const result = await this.service.execute7(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action8(req, res) {
    try {
      const result = await this.service.execute8(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action9(req, res) {
    try {
      const result = await this.service.execute9(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action10(req, res) {
    try {
      const result = await this.service.execute10(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action11(req, res) {
    try {
      const result = await this.service.execute11(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action12(req, res) {
    try {
      const result = await this.service.execute12(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action13(req, res) {
    try {
      const result = await this.service.execute13(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action14(req, res) {
    try {
      const result = await this.service.execute14(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

  async action15(req, res) {
    try {
      const result = await this.service.execute15(req.body);
      res.status(200).json({ ok: true, data: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message });
    }
  }

}

export function createAnnouncementController(service) { return new AnnouncementController(service); }
export default AnnouncementController;
