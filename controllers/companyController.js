import pool from "../config/db.js";
import { validationResult } from "express-validator";
import { uploadBufferToCloudinary } from "../utils/cloudinaryUpload.js";

// -------------------- DB Functions --------------------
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

export const updateCompanyProfile = async (owner_id, fields) => {
  const setClauses = [];
  const values = [];
  let idx = 1;

  for (const [key, value] of Object.entries(fields)) {
    setClauses.push(`${key} = $${idx}`);
    values.push(value);
    idx++;
  }

  const query = `
    UPDATE company_profile
    SET ${setClauses.join(", ")}
    WHERE owner_id = $${idx}
    RETURNING *;
  `;
  values.push(owner_id);

  const result = await pool.query(query, values);
  return result.rows[0];
};

// -------------------- Controller Functions --------------------
export const registerCompany = async (req, res, next) => {
  try {
    // Validate inputs
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const owner_id = req.user.id;
    const {
      company_name, address, city, state, country,
      postal_code, website, industry, founded_date, description, social_links
    } = req.body;

    let logo_url = null, banner_url = null;

    if (req.files?.logo?.[0]) {
      logo_url = await uploadBufferToCloudinary(
        req.files.logo[0].buffer,
        `logo_${owner_id}_${Date.now()}`,
        "company_logos"
      );
    }
    if (req.files?.banner?.[0]) {
      banner_url = await uploadBufferToCloudinary(
        req.files.banner[0].buffer,
        `banner_${owner_id}_${Date.now()}`,
        "company_banners"
      );
    }

    const company = await createCompanyProfile({
      owner_id,
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website: website || null,
      logo_url,
      banner_url,
      industry,
      founded_date: founded_date || null,
      description: description || null,
      social_links: social_links ? JSON.stringify(JSON.parse(social_links)) : null
    });

    return res.status(201).json({ success: true, data: company });
  } catch (err) {
    next(err);
  }
};

export const getCompanyProfile = async (req, res, next) => {
  try {
    const company = await getCompanyProfileByOwner(req.user.id);
    if (!company) {
      return res.status(404).json({ success: false, message: "Company not found" });
    }
    return res.json({ success: true, data: company });
  } catch (err) {
    next(err);
  }
};

export const updateCompanyProfileController = async (req, res, next) => {
  try {
    const fields = { ...req.body };

    if (req.files?.logo?.[0]) {
      fields.logo_url = await uploadBufferToCloudinary(
        req.files.logo[0].buffer,
        `logo_${req.user.id}_${Date.now()}`,
        "company_logos"
      );
    }
    if (req.files?.banner?.[0]) {
      fields.banner_url = await uploadBufferToCloudinary(
        req.files.banner[0].buffer,
        `banner_${req.user.id}_${Date.now()}`,
        "company_banners"
      );
    }

    if (fields.social_links) {
      fields.social_links = JSON.stringify(JSON.parse(fields.social_links));
    }

    const updatedCompany = await updateCompanyProfile(req.user.id, fields);
    return res.json({ success: true, data: updatedCompany });
  } catch (err) {
    next(err);
  }
};
