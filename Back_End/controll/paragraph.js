const Paragraph = require('../Models/model_paragraph');

const getallpara = async (req, res) => {
  try {
    const paragraphs = await Paragraph.find();

    return res.status(200).json({
      success: true,
      message: 'All paragraph fetched successfully',
      data: paragraphs
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

const getallparaByid = async (req, res) => {
  try {
    const paraById = req.params.id;

    const details = await Paragraph.findById(paraById);

    if (!details) {
      return res.status(404).json({
        success: false,
        message: 'This paragraph id is not found'
      });
    }

    res.status(202).json({
      success: true,
      message: 'Paragraph found successfully',
      data: details
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}

const addpara = async (req, res) => {
  try {
    const add = req.body;

    const newpara = await Paragraph.create(add);

    res.status(201).json({
      success: true,
      message: 'Added successfully',
      data: newpara
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

module.exports = { getallpara,getallparaByid,addpara };
