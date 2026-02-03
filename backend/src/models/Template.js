const pool = require("../config/database");

const Template = {
  // Pesquisa todos os templates
  async getAll() {
    const result = await pool.query("SELECT * FROM template ORDER BY id");
    return result.rows;
  },

  // Pesquisa um template pelo id
  async getById(id) {
    const result = await pool.query("SELECT * FROM template WHERE id = $1", [
      id,
    ]);
    return result.rows[0];
  },

  // Atualiza um template
  async update(id, data) {
    const {
      img_template,
      nome_do_template,
      html_template,
      css_template,
      js_template,
    } = data;
    const result = await pool.query(
      `UPDATE templates SET 
       img_template = $1, 
       nome_do_template = $2, 
       html_template = $3, 
       css_template = $4, 
       js_template = $5,
       updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 RETURNING *`,
      [
        img_template,
        nome_do_template,
        html_template,
        css_template,
        js_template,
        id,
      ],
    );
    return result.rows[0];
  },

  // Cria um novo template
  async create(data) {
    const {
      img_template,
      nome_do_template,
      html_template,
      css_template,
      js_template,
    } = data;
    const result = await pool.query(
      "INSERT INTO template (img_template, nome_do_template, html_template, css_template, js_template) VALUES  ($1, $2, $3, $4, $5) RETURNING *",
      [
        img_template,
        nome_do_template,
        html_template,
        css_template,
        js_template,
      ],
    );
    return result.rows[0];
  },

  // Deleta um template
  async delete(id) {
    const reult = await pool("DELETE FROM template WHERE id = $1 RETURNING *", [
      id,
    ]);
    return result.rows[0];
  },
};
