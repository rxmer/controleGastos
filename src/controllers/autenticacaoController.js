import { supabase } from "../config/db.js";

export async function cadastrar(req, res) {
  try {
    // pegar os dados do corpo da requisição
    const { nome, email, password } = req.body;

    //criar autenticação no supabase
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      return res.status(400).json({ error: error.message });
    }

    //criar na tabela de usuários
    await supabase.from("usuarios").insert({
      id: data.user.id,
      nome,
    });

    return res.status(201).json({
      message: "usuario cadastrado com suceso",
      user: data.user,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao cadastrar usuario" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }
  } catch (err) {
    return res.status(500).json({
      error: err.message,
    });
  }
}

export async function logout(req, res) {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.json({
      message: "Logout realizado",
    });
  } catch (err) {
    return res.status(500).json({
      error: err.message,
    });
  }
}
