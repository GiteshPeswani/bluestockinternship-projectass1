import pool from "../config/db.js";

export const createCompanyProfile = async (data) => {
  const {
    owner_id,
    company_name,
    address,
    city,
    state,
    country,
    postal_code,
    website,
    logo_url,
    banner_url,
    industry,
    founded_date,
    description,
    social_links
  } = data;

  const query = `
    INSERT INTO company_profile (
      owner_id, company_name, address, city, state, country, postal_code,
      website, logo_url, banner_url, industry, founded_date, description, social_links
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7,
      $8, $9, $10, $11, $12, $13, $14
    ) RETURNING id
  `;

  const values = [
    owner_id, company_name, address, city, state, country, postal_code,
    website, logo_url, banner_url, industry, founded_date, description, social_links
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export const getCompanyProfileByOwner = async (owner_id) => {
  const query = `SELECT * FROM company_profile WHERE owner_id = $1 LIMIT 1`;
  const result = await pool.query(query, [owner_id]);
  return result.rows[0];
};
